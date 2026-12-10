export function motionDisponible() {
    return typeof window !== "undefined" && "DeviceMotionEvent" in window;
}

export function motionRequierePermiso() {
    return motionDisponible() && typeof DeviceMotionEvent.requestPermission === "function";
}

export async function pedirPermisoMotion() {
    if (!motionRequierePermiso()) return "granted";
    try {
        const resultado = await DeviceMotionEvent.requestPermission();
        return resultado === "granted" ? "granted" : "denied";
    } catch (e) {
        return "denied";
    }
}

export function iniciarEscuchaMotion(callback) {
    function onMotion(evento) {
        const a = evento.accelerationIncludingGravity;
        if (!a || a.x === null || a.x === undefined) return;
        callback(a.x, a.y, a.z, performance.now() / 1e3);
    }
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
}

export function geolocationDisponible() {
    return typeof navigator !== "undefined" && "geolocation" in navigator;
}

export function iniciarSeguimientoGPS(onPosicion, onError) {
    if (!geolocationDisponible()) return null;
    return navigator.geolocation.watchPosition(posicion => {
        onPosicion(posicion.coords.latitude, posicion.coords.longitude, posicion.coords.accuracy, Date.now());
    }, error => {
        if (onError) onError(error);
    }, {
        enableHighAccuracy: true,
        maximumAge: 1e4,
        timeout: 2e4
    });
}

export function detenerSeguimientoGPS(watchId) {
    if (watchId !== null && watchId !== undefined && geolocationDisponible()) {
        navigator.geolocation.clearWatch(watchId);
    }
}