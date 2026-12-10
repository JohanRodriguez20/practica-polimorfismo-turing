import mSesion from "./mSesion.js";

export default class mTallerGrupal extends mSesion {
  private _asistentes: number = 2;
  private _guiaPdf: boolean = false;

  constructor({codigo, materia, horas, asistentes, guiaPdf}: {
    codigo: string; materia: string; horas: number; asistentes: number; guiaPdf: boolean;}) {
    super({ codigo, materia, horas });
    this.asistentes = asistentes; this.guiaPdf = guiaPdf;
  }

  set asistentes(valor: number) {const cantidad = +valor; this._asistentes = cantidad < 2 ? 2 : cantidad}

  get asistentes(): number {return this._asistentes;}

  set guiaPdf(valor: boolean) {this._guiaPdf = Boolean(valor);}

  get guiaPdf(): boolean {return this._guiaPdf;}

  override montoTotal(): number {
    const base = this.horas * 4 * this.asistentes;
    const extra = this.guiaPdf ? 1.5 * this.asistentes : 0;
    return base + extra;
  }
}
