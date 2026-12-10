import mPlataforma from "../models/mPlataforma.js";
export default class cPlataforma {
    mPlataforma = new mPlataforma();
    vPlataforma;
    cSesion;
    constructor(vistaPlataforma, controladorSesion) {
        this.vPlataforma = vistaPlataforma;
        this.cSesion = controladorSesion;
        this.vPlataforma.onNuevaSesion(() => this.procesarNuevaSesion());
    }
    //Acá va el "iniciar" que quitaste xd.
    registrarSesion(sesion) {
        this.mPlataforma.procesarSesion(sesion);
        this.vPlataforma.reportarSesion({
            codigo: sesion.codigo,
            materia: sesion.materia,
            total: sesion.montoTotal(),
            gananciaTutor: sesion.gananciaTutor(),
        });
        this.vPlataforma.reportar({
            totalComisiones: this.mPlataforma.totalComisiones(),
            codigoMayorGanancia: this.mPlataforma.sesionMayorGanancia(),
        });
    }
    procesarNuevaSesion() {
        this.cSesion.solicitarSesion((sesion) => {
            if (sesion !== null) {
                this.registrarSesion(sesion);
            }
        });
    }
}
