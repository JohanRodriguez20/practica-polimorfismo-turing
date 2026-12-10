import { iPlataforma } from "../interfaces/iPlataforma.js";

export default class vPlataformaPlain implements iPlataforma {
  private btNuevaSesion: HTMLButtonElement;
  private lblSesiones: HTMLElement;
  private lblTotalComisiones: HTMLElement;
  private lblMayorGanancia: HTMLElement;

  constructor() {
    this.btNuevaSesion = document.getElementById("body_btNuevaSesion") as HTMLButtonElement;
    this.lblSesiones = document.getElementById("body_lblSesiones") as HTMLElement;
    this.lblTotalComisiones = document.getElementById("body_lblTotalComisiones") as HTMLElement;
    this.lblMayorGanancia = document.getElementById("body_lblMayorGanancia") as HTMLElement;
  }

  onNuevaSesion(callback: () => void): void {this.btNuevaSesion.onclick = callback;}

  reportarSesion({codigo, materia, total, gananciaTutor}: {
    codigo: string; materia: string; total: number; gananciaTutor: number}): void {
    this.lblSesiones.innerHTML += `<div>${codigo} (${materia}) -> Total: $${total.toFixed(2)} | Tutor gana: $${gananciaTutor.toFixed(2)}</div>`;
  }

  reportar({totalComisiones, codigoMayorGanancia}: {
    totalComisiones: number; codigoMayorGanancia: string}): void {
    this.lblTotalComisiones.innerHTML = `$${totalComisiones.toFixed(2)}`;
    this.lblMayorGanancia.innerHTML = codigoMayorGanancia;
  }
}
