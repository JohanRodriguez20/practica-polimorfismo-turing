import mSesion from "./mSesion.js";
export default class mTallerGrupal extends mSesion {
    _asistentes = 2;
    _guiaPdf = false;
    constructor({ codigo, materia, horas, asistentes, guiaPdf, }) {
        super({ codigo, materia, horas });
        this.asistentes = asistentes;
        this.guiaPdf = guiaPdf;
    }
    set asistentes(valor) {
        const cantidad = +valor;
        this._asistentes = cantidad < 2 ? 2 : cantidad;
    }
    get asistentes() {
        return this._asistentes;
    }
    set guiaPdf(valor) {
        this._guiaPdf = Boolean(valor);
    }
    get guiaPdf() {
        return this._guiaPdf;
    }
    montoTotal() {
        const base = this.horas * 4 * this.asistentes;
        const extra = this.guiaPdf ? 1.5 * this.asistentes : 0;
        return base + extra;
    }
}
