export const CLAVE_EXPORTADAS = "baozi_fotos_exportadas_v1";

const DIA = /^\d{4}-\d{2}-\d{2}$/;

export function diaDeFoto(foto) {
    if (typeof foto?.dia === "string" && DIA.test(foto.dia)) return foto.dia;
    if (!Number.isFinite(foto?.t) || foto.t <= 0) return "";
    const d = new Date(foto.t);
    if (!Number.isFinite(d.getTime())) return "";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function leerExportadas(almacen) {
    try {
        const datos = JSON.parse((almacen || localStorage).getItem(CLAVE_EXPORTADAS) || "[]");
        return new Set(Array.isArray(datos) ? datos.filter(k => typeof k === "string") : []);
    } catch (e) {
        return new Set;
    }
}

export function seleccionarFotos(fotos, modo = "pendientes", desde = "", exportadas = leerExportadas()) {
    const validas = (Array.isArray(fotos) ? fotos : []).filter(f => f && typeof f.clave === "string" && typeof f.dataUrl === "string");
    if (modo === "todas") return validas;
    if (modo === "fecha") return DIA.test(desde) ? validas.filter(f => diaDeFoto(f) >= desde) : [];
    return validas.filter(f => !exportadas.has(f.clave));
}

export function marcarExportadas(claves, almacen) {
    try {
        const destino = almacen || localStorage;
        const registro = leerExportadas(destino);
        for (const clave of claves) if (typeof clave === "string") registro.add(clave);
        destino.setItem(CLAVE_EXPORTADAS, JSON.stringify([...registro]));
        return true;
    } catch (e) {
        return false;
    }
}
