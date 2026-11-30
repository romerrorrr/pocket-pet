const forzadas = {
    velitas: null,
    navidad: null,
    nevada: null,
    fuegos: null,
    medianoche: null
};

export function forzar(que, si) {
    if (!(que in forzadas)) return;
    forzadas[que] = si === null || si === undefined ? null : !!si;
}

const mes = f => f.getMonth();

const dia = f => f.getDate();

const hora = f => f.getHours();

export function esNocheDeVelitas(f = new Date) {
    if (forzadas.velitas !== null) return forzadas.velitas;
    return mes(f) === 11 && (dia(f) === 7 && hora(f) >= 17 || dia(f) === 8 && hora(f) < 3);
}

export function esTemporadaNavidad(f = new Date) {
    if (forzadas.navidad !== null) return forzadas.navidad;
    return mes(f) === 11 && dia(f) >= 16 || mes(f) === 0 && dia(f) <= 6;
}

export function esNevadaNavidena(f = new Date) {
    if (forzadas.nevada !== null) return forzadas.nevada;
    return mes(f) === 11 && (dia(f) === 24 && hora(f) >= 18 || dia(f) === 25);
}

export function esNocheDeFuegos(f = new Date) {
    if (forzadas.fuegos !== null) return forzadas.fuegos;
    return mes(f) === 11 && dia(f) === 31 && hora(f) >= 20 || mes(f) === 0 && dia(f) === 1 && hora(f) < 2;
}

export function esMedianocheDeAnioNuevo(f = new Date) {
    if (forzadas.medianoche !== null) return forzadas.medianoche;
    return mes(f) === 11 && dia(f) === 31 && hora(f) === 23 && f.getMinutes() >= 59 || mes(f) === 0 && dia(f) === 1 && hora(f) === 0 && f.getMinutes() < 10;
}

export function esVeladaDeAnioNuevo(f = new Date) {
    if (forzadas.fuegos !== null) return forzadas.fuegos;
    return mes(f) === 11 && dia(f) === 31 && hora(f) >= 22 || mes(f) === 0 && dia(f) === 1 && hora(f) === 0 && f.getMinutes() < 30;
}

export function segundosParaAnioNuevo(f = new Date) {
    if (!(mes(f) === 11 && dia(f) === 31 && hora(f) === 23 && f.getMinutes() === 59)) return null;
    return 60 - f.getSeconds();
}

export function nochesParaNavidad(f = new Date) {
    if (mes(f) !== 11 || dia(f) > 25) return null;
    return 25 - dia(f);
}

export function anioQueEmpieza(f = new Date) {
    return mes(f) === 11 ? f.getFullYear() + 1 : f.getFullYear();
}

export function estadoFiestas(f = new Date) {
    return {
        velitas: esNocheDeVelitas(f),
        navidad: esTemporadaNavidad(f),
        nevada: esNevadaNavidena(f),
        fuegos: esNocheDeFuegos(f),
        medianoche: esMedianocheDeAnioNuevo(f)
    };
}
