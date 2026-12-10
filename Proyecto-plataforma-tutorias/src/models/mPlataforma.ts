import { mSesion } from "./mSesion.js";

export default class mPlataforma {
  private acumComisiones: number;
  private maxGananciaTutor: number;
  private codigoMayorGanancia: string;

  constructor() {
    this.acumComisiones = 0; this.maxGananciaTutor = 0; this.codigoMayorGanancia = "";
  }

  procesarSesion(sesion: mSesion): void {
    this.acumComisiones += sesion.comisionPlataforma();
    const ganancia = sesion.gananciaTutor();
    if (ganancia > this.maxGananciaTutor) {this.maxGananciaTutor = ganancia; this.codigoMayorGanancia = sesion.codigo;}
  }

  totalComisiones(): number {return this.acumComisiones;}

  sesionMayorGanancia(): string {return this.codigoMayorGanancia;}
}
