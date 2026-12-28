const forzadas = {
    velitas: null,
    navidad: null,
    nevada: null,
    fuegos: null,
    medianoche: null,
    santa: null,
    alumbrados: null
};

export function forzar(que, si) {
    if (!(que in forzadas)) return;
    forzadas[que] = si === null || si === undefined ? null : !!si;
}

const CLAVE_NAVIDAD = "baozi_decoracion_navidad";

// true: puesta. false: quitada. null: nadie la ha tocado y manda el calendario.
function navidadElegida() {
    try {
        const v = localStorage.getItem(CLAVE_NAVIDAD);
        return v === "1" ? true : v === "0" ? false : null;
    } catch (e) {
        return null;
    }
}

export function ponerNavidad(si) {
    try {
        localStorage.setItem(CLAVE_NAVIDAD, si ? "1" : "0");
    } catch (e) {}
}

export const navidadQuitada = () => navidadElegida() === false;

const mes = f => f.getMonth();

const dia = f => f.getDate();

const hora = f => f.getHours();

export function esNocheDeVelitas(f = new Date) {
    if (forzadas.velitas !== null) return forzadas.velitas;
    return mes(f) === 11 && (dia(f) === 7 && hora(f) >= 17 || dia(f) === 8 && hora(f) < 3);
}

export const esNavidadEnCalendario = (f = new Date) => mes(f) === 11 && dia(f) >= 16 || mes(f) === 0 && dia(f) <= 6;

export function esTemporadaNavidad(f = new Date) {
    if (forzadas.navidad !== null) return forzadas.navidad;
    return navidadElegida() ?? esNavidadEnCalendario(f);
}

export function esNevadaNavidena(f = new Date) {
    if (forzadas.nevada !== null) return forzadas.nevada;
    if (navidadQuitada()) return false;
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

export function estadoFiestas(f = new Date) {
    return {
        velitas: esNocheDeVelitas(f),
        navidad: esTemporadaNavidad(f),
        nevada: esNevadaNavidena(f),
        fuegos: esNocheDeFuegos(f),
        medianoche: esMedianocheDeAnioNuevo(f),
        alumbrados: esTemporadaDeAlumbrados(f),
        santa: esNocheDeSanta(f)
    };
}

const md = f => (mes(f) + 1) * 100 + dia(f);

export const anioDeTemporada = (f = new Date) => mes(f) === 0 ? f.getFullYear() - 1 : f.getFullYear();

export function diaDeNovena(f = new Date) {
    if (navidadQuitada()) return null;
    const k = md(f);
    return k >= 1216 && k <= 1224 ? k - 1215 : null;
}

export function nocheDeNovena(f = new Date) {
    if (hora(f) >= 17) return diaDeNovena(f);
    if (hora(f) < 2) return diaDeNovena(new Date(f.getTime() - 3 * 36e5));
    return null;
}

export function esTemporadaDeAlumbrados(f = new Date) {
    if (forzadas.alumbrados !== null) return forzadas.alumbrados;
    return esTemporadaNavidad(f);
}

export function esNocheDeSanta(f = new Date) {
    if (forzadas.santa !== null) return forzadas.santa;
    if (navidadQuitada()) return false;
    const k = md(f);
    if (k < 1220 || k > 1226) return false;
    if (k === 1226) return hora(f) < 4;
    return hora(f) >= 18 || hora(f) < 4 && k > 1220;
}

export const esDiaDeGorro = (f = new Date) => !navidadQuitada() && (md(f) === 1224 || md(f) === 1225);

export const regalosAbribles = (f = new Date) => md(f) >= 1225 || md(f) <= 106;

export const esDiaDeInocentes = (f = new Date) => md(f) === 1228;

export const esDiaDeAmarillo = (f = new Date) => md(f) === 1231 || md(f) === 101;

export const esHoraDeMaleta = (f = new Date) => md(f) === 1231 && hora(f) >= 12 || md(f) === 101 && hora(f) < 12;

export const esCincoPaLasDoce = (f = new Date) => md(f) === 1231 && hora(f) === 23 && f.getMinutes() >= 55 && f.getMinutes() <= 58;

export const esDiaDeUvas = (f = new Date) => md(f) === 101;

export const esHoraDeQuemar = (f = new Date) => md(f) === 1231 && hora(f) === 23 && f.getMinutes() >= 55 || md(f) >= 101 && md(f) <= 106;

export const anioQueSeVa = (f = new Date) => mes(f) === 0 ? f.getFullYear() - 1 : f.getFullYear();

export const anioViejoVencido = (f = new Date) => md(f) >= 107 && md(f) < 1226;