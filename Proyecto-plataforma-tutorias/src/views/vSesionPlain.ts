import { iSesion } from "../interfaces/iSesion.js";

export default class vSesionPlain implements iSesion {
  private vista: HTMLElement;
  private inCodigo: HTMLInputElement;
  private inMateria: HTMLInputElement;
  private inHoras: HTMLInputElement;
  private inTipo: HTMLSelectElement;
  private grpIndividual: HTMLElement;
  private grpGrupal: HTMLElement;
  private inUrgencia: HTMLInputElement;
  private inAsistentes: HTMLInputElement;
  private inGuiaPdf: HTMLInputElement;
  private btAceptar: HTMLButtonElement;
  private btCancelar: HTMLButtonElement;

  constructor() {
    this.vista = document.getElementById("sesion") as HTMLElement;
    this.inCodigo = document.getElementById("sesion_inCodigo") as HTMLInputElement;
    this.inMateria = document.getElementById("sesion_inMateria") as HTMLInputElement;
    this.inHoras = document.getElementById("sesion_inHoras") as HTMLInputElement;
    this.inTipo = document.getElementById("sesion_inTipo") as HTMLSelectElement;
    this.grpIndividual = document.getElementById("sesion_grpIndividual") as HTMLElement;
    this.grpGrupal = document.getElementById("sesion_grpGrupal") as HTMLElement;
    this.inUrgencia = document.getElementById("sesion_inUrgencia") as HTMLInputElement;
    this.inAsistentes = document.getElementById("sesion_inAsistentes") as HTMLInputElement;
    this.inGuiaPdf = document.getElementById("sesion_inGuiaPdf") as HTMLInputElement;
    this.btAceptar = document.getElementById("sesion_btAceptar") as HTMLButtonElement;
    this.btCancelar = document.getElementById("sesion_btCancelar") as HTMLButtonElement;

    this.inTipo.onchange = () => this.actualizarModalidad();
  }

  private actualizarModalidad(): void {const esIndividual = this.inTipo.value === "Individual";
    this.grpIndividual.hidden = !esIndividual;
    this.grpGrupal.hidden = esIndividual;
  }

  get codigo(): string {return this.inCodigo.value.trim();}

  get materia(): string {return this.inMateria.value.trim();}

  get horas(): number {return +this.inHoras.value;}

  get tipo(): string {return this.inTipo.value;}

  get urgencia(): boolean {return this.inUrgencia.checked;}

  get asistentes(): number {return +this.inAsistentes.value;}

  get guiaPdf(): boolean {return this.inGuiaPdf.checked;}

  mostrar(): void {
    this.inCodigo.value = ""; this.inMateria.value = ""; this.inHoras.value = "";
    this.inTipo.value = "Individual";
    this.inUrgencia.checked = false; this.inAsistentes.value = "2"; this.inGuiaPdf.checked = false;
    this.actualizarModalidad();
    this.vista.hidden = false;
  }

  ocultar(): void {this.vista.hidden = true;}

  onAceptar(callback: () => void): void {this.btAceptar.onclick = callback;}

  onCancelar(callback: () => void): void {this.btCancelar.onclick = callback;}
}
