import mPlataforma from "../models/mPlataforma.js";
import { mSesion } from "../models/mSesion.js";
import mTutoriaIndividual from "../models/mTutoriaIndividual.js";
import mTallerGrupal from "../models/mTallerGrupal.js";
import { iPlataforma } from "../interfaces/iPlataforma.js";
import cSesion from "./cSesion.js";

export default class cPlataforma {
  private plataforma: mPlataforma = new mPlataforma();
  private vPlataforma: iPlataforma;
  private controladorSesion: cSesion;

  constructor(vistaPlataforma: iPlataforma, controladorSesion: cSesion) {
    this.vPlataforma = vistaPlataforma; this.controladorSesion = controladorSesion;
    this.vPlataforma.onNuevaSesion(() => this.procesarNuevaSesion());
  }

  private registrarSesion(sesion: mSesion): void {
    this.plataforma.procesarSesion(sesion);
    this.vPlataforma.reportarSesion({codigo: sesion.codigo, materia: sesion.materia, total: sesion.montoTotal(), gananciaTutor: sesion.gananciaTutor()});
    this.vPlataforma.reportar({totalComisiones: this.plataforma.totalComisiones(), codigoMayorGanancia: this.plataforma.sesionMayorGanancia()});
  }

  private procesarNuevaSesion(): void {this.controladorSesion.solicitarSesion((sesion) => {if (sesion !== null) {this.registrarSesion(sesion) }})}
}
