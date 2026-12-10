export const MOTIVOS_ACCION_FALLIDA = {
    feed: [ "Shhh…", "Baozi is asleep" ],
    water: [ "Shhh…", "Baozi is asleep" ],
    clean: [ "Shhh…", "Baozi is asleep" ],
    play: [ "Shhh…", "Baozi is asleep" ],
    medicine: [ "All good!", "Baozi isn't sick" ]
};

export function ejecutarItemMenu(itemId, mascota, ahoraMs = null) {
    switch (itemId) {
      case "feed":
        return {
            tipo: "accion",
            ok: mascota.alimentar(ahoraMs)
        };

      case "water":
        return {
            tipo: "accion",
            ok: mascota.darAgua(ahoraMs)
        };

      case "clean":
        return {
            tipo: "accion",
            ok: mascota.limpiar(ahoraMs)
        };

      case "sleep":
        return {
            tipo: "accion",
            ok: mascota.alternarDormir(ahoraMs)
        };

      case "medicine":
        return {
            tipo: "accion",
            ok: mascota.darMedicina(ahoraMs)
        };

      case "play":
        return {
            tipo: "minijuego",
            ok: true
        };

      case "lens":
        return {
            tipo: "lente",
            ok: true
        };

      default:
        return null;
    }
}

export class ControladorVistas {
    constructor() {
        this.vista = "nombre";
        this.consultaActual = null;
    }
    irACara() {
        this.vista = "cara";
        this.consultaActual = null;
    }
    abrirConsulta(idConsulta) {
        this.consultaActual = idConsulta;
        this.vista = "consulta";
    }
}