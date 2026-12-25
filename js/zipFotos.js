// ZIP sin compresión: los PNG ya están comprimidos. Un solo archivo evita que el navegador bloquee múltiples descargas.
const tabla = Uint32Array.from({length: 256}, (_, n) => {
    for (let i = 0; i < 8; i++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1;
    return n >>> 0;
});

function crc32(datos) {
    let c = 0xffffffff;
    for (const b of datos) c = (c >>> 8) ^ tabla[(c ^ b) & 255];
    return (c ^ 0xffffffff) >>> 0;
}

export async function zipDeFotos(archivos) {
    if (!archivos.length || archivos.length > 65535) throw new Error("ZIP size");
    const bloques = [], directorio = [];
    let offset = 0, tamDirectorio = 0;
    const encoder = new TextEncoder;
    for (const archivo of archivos) {
        const nombre = encoder.encode(archivo.name);
        const datos = new Uint8Array(await archivo.arrayBuffer());
        if (offset + datos.length + 30 + nombre.length > 0xffffffff) throw new Error("ZIP size");
        const crc = crc32(datos);
        const local = new Uint8Array(30 + nombre.length), l = new DataView(local.buffer);
        l.setUint32(0, 0x04034b50, true);
        l.setUint16(4, 20, true);
        l.setUint16(6, 0x800, true);
        l.setUint16(12, 0x21, true);
        l.setUint32(14, crc, true);
        l.setUint32(18, datos.length, true);
        l.setUint32(22, datos.length, true);
        l.setUint16(26, nombre.length, true);
        local.set(nombre, 30);
        const central = new Uint8Array(46 + nombre.length), c = new DataView(central.buffer);
        c.setUint32(0, 0x02014b50, true);
        c.setUint16(4, 20, true);
        c.setUint16(6, 20, true);
        c.setUint16(8, 0x800, true);
        c.setUint16(14, 0x21, true);
        c.setUint32(16, crc, true);
        c.setUint32(20, datos.length, true);
        c.setUint32(24, datos.length, true);
        c.setUint16(28, nombre.length, true);
        c.setUint32(42, offset, true);
        central.set(nombre, 46);
        bloques.push(local, archivo);
        directorio.push(central);
        offset += local.length + datos.length;
        tamDirectorio += central.length;
    }
    if (offset + tamDirectorio + 22 > 0xffffffff) throw new Error("ZIP size");
    const fin = new Uint8Array(22), e = new DataView(fin.buffer);
    e.setUint32(0, 0x06054b50, true);
    e.setUint16(8, archivos.length, true);
    e.setUint16(10, archivos.length, true);
    e.setUint32(12, tamDirectorio, true);
    e.setUint32(16, offset, true);
    return new Blob([...bloques, ...directorio, fin], {type: "application/zip"});
}
