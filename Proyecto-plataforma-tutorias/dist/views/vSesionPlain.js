export default class vSesionPlain {
    vista;
    inCodigo;
    inMateria;
    inHoras;
    inTipo;
    grpIndividual;
    grpGrupal;
    inUrgencia;
    inAsistentes;
    inGuiaPdf;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("sesion");
        this.inCodigo = document.getElementById("sesion_inCodigo");
        this.inMateria = document.getElementById("sesion_inMateria");
        this.inHoras = document.getElementById("sesion_inHoras");
        this.inTipo = document.getElementById("sesion_inTipo");
        this.grpIndividual = document.getElementById("sesion_grpIndividual");
        this.grpGrupal = document.getElementById("sesion_grpGrupal");
        this.inUrgencia = document.getElementById("sesion_inUrgencia");
        this.inAsistentes = document.getElementById("sesion_inAsistentes");
        this.inGuiaPdf = document.getElementById("sesion_inGuiaPdf");
        this.btAceptar = document.getElementById("sesion_btAceptar");
        this.btCancelar = document.getElementById("sesion_btCancelar");
        this.inTipo.onchange = () => this.actualizarModalidad();
    }
    actualizarModalidad() {
        const esIndividual = this.inTipo.value === "Individual";
        this.grpIndividual.hidden = !esIndividual;
        this.grpGrupal.hidden = esIndividual;
    }
    get codigo() {
        return this.inCodigo.value.trim();
    }
    get materia() {
        return this.inMateria.value.trim();
    }
    get horas() {
        return +this.inHoras.value;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get urgencia() {
        return this.inUrgencia.checked;
    }
    get asistentes() {
        return +this.inAsistentes.value;
    }
    get guiaPdf() {
        return this.inGuiaPdf.checked;
    }
    mostrar() {
        this.inCodigo.value = "";
        this.inMateria.value = "";
        this.inHoras.value = "";
        this.inTipo.value = "Individual";
        this.inUrgencia.checked = false;
        this.inAsistentes.value = "2";
        this.inGuiaPdf.checked = false;
        this.actualizarModalidad();
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
}
