export default class vPlataformaPlain {
    btNuevaSesion;
    lblSesiones;
    lblTotalComisiones;
    lblMayorGanancia;
    constructor() {
        this.btNuevaSesion = document.getElementById("body_btNuevaSesion");
        this.lblSesiones = document.getElementById("body_lblSesiones");
        this.lblTotalComisiones = document.getElementById("body_lblTotalComisiones");
        this.lblMayorGanancia = document.getElementById("body_lblMayorGanancia");
    }
    onNuevaSesion(callback) {
        this.btNuevaSesion.onclick = callback;
    }
    reportarSesion({ codigo, materia, total, gananciaTutor, }) {
        this.lblSesiones.innerHTML += `<div>${codigo} (${materia}) -> Total: $${total.toFixed(2)} | Tutor gana: $${gananciaTutor.toFixed(2)}</div>`;
    }
    reportar({ totalComisiones, codigoMayorGanancia, }) {
        this.lblTotalComisiones.innerHTML = `$${totalComisiones.toFixed(2)}`;
        this.lblMayorGanancia.innerHTML = codigoMayorGanancia;
    }
}
