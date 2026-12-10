import mTutoriaIndividual from "../models/mTutoriaIndividual.js";
import mTallerGrupal from "../models/mTallerGrupal.js";
export default class cSesion {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onAceptar(() => this.btAceptarOnClick());
        this.vista.onCancelar(() => this.btCancelarOnClick());
    }
    solicitarSesion(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btAceptarOnClick() {
        let instancia;
        if (this.vista.tipo === "Individual") {
            instancia = new mTutoriaIndividual({
                codigo: this.vista.codigo,
                materia: this.vista.materia,
                horas: this.vista.horas,
                urgencia: this.vista.urgencia,
            });
        }
        else {
            instancia = new mTallerGrupal({
                codigo: this.vista.codigo,
                materia: this.vista.materia,
                horas: this.vista.horas,
                asistentes: this.vista.asistentes,
                guiaPdf: this.vista.guiaPdf,
            });
        }
        this.vista.ocultar();
        this.callback(instancia);
    }
    btCancelarOnClick() {
        this.vista.ocultar();
        this.callback(null);
    }
}
