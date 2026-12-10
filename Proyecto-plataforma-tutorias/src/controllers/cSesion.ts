import { iSesion } from "../interfaces/iSesion.js";
import mSesion from "../models/mSesion.js";
import mTutoriaIndividual from "../models/mTutoriaIndividual.js";
import mTallerGrupal from "../models/mTallerGrupal.js";

export default class cSesion {
  private vista: iSesion;
  private callback!: (sesion: mSesion | null) => void;

  constructor(vista: iSesion) {this.vista = vista; this.vista.onAceptar(() => this.btAceptarOnClick()); this.vista.onCancelar(() => this.btCancelarOnClick());}

  solicitarSesion(callback: (sesion: mSesion | null) => void): void {this.callback = callback; 
    this.vista.mostrar()
  }

  private btAceptarOnClick(): void {
    let instancia: mSesion;
    if (this.vista.tipo === "Individual") {
      instancia = new mTutoriaIndividual({codigo: this.vista.codigo, materia: this.vista.materia, horas: this.vista.horas, urgencia: this.vista.urgencia})} 
    else {instancia = new mTallerGrupal({codigo: this.vista.codigo, materia: this.vista.materia, horas: this.vista.horas, asistentes: this.vista.asistentes,
      guiaPdf: this.vista.guiaPdf
    })}

    this.vista.ocultar();
    this.callback(instancia);
  }

  private btCancelarOnClick(): void {this.vista.ocultar(); this.callback(null);}
}
