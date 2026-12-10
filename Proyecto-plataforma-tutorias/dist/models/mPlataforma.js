export default class mPlataforma {
    acumComisiones;
    maxGananciaTutor;
    codigoMaxGanancia;
    constructor() {
        this.acumComisiones = 0;
        this.maxGananciaTutor = 0;
        this.codigoMaxGanancia = "";
    }
    procesarSesion(sesion) {
        this.acumComisiones += sesion.comisionPlataforma();
        const ganancia = sesion.gananciaTutor();
        if (ganancia > this.maxGananciaTutor) {
            this.maxGananciaTutor = ganancia;
            this.codigoMaxGanancia = sesion.codigo;
        }
    }
    totalComisiones() {
        return this.acumComisiones;
    }
    sesionMayorGanancia() {
        return this.codigoMaxGanancia;
    }
}
