export default class Cl_pruebaCarne {
    constructor() {
        this.minPrecio = Infinity;
        this.nombreMejorPrecio = "";
        this.acPeso = 0;
    }
    procesarBodega(b) {
        if (b.precioBs < this.minPrecio) {
            this.minPrecio = b.precioBs;
            this.nombreMejorPrecio = b.nombre;
        }
        else {
            this.minPrecio = this.minPrecio;
        }
        this.acPeso += b.pesoGr;
    }
    mejorPrecio() {
        return this.minPrecio;
    }
    pesoTotalAcumulado() {
        return this.acPeso;
    }
    nombreMP() {
        return this.nombreMejorPrecio;
    }
}
