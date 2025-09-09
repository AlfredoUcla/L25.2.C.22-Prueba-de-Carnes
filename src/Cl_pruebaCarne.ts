import Cl_bodega from "./Cl_bodega";

export default class Cl_pruebaCarne {
    private minPrecio: number = Infinity;
    private nombreMejorPrecio: string = "";
    private acPeso: number = 0;
    constructor() {}

    procesarBodega(b: Cl_bodega): void {
    if (b.precioBs < this.minPrecio) {
        this.minPrecio = b.precioBs;
        this.nombreMejorPrecio = b.nombre;}
        else { this.minPrecio = this.minPrecio; }

    this.acPeso += b.pesoGr;
    }

    nombreMP(): string {
        return this.nombreMejorPrecio;
    }
    mejorPrecio(): number {
        return this.minPrecio;
    }

    pesoTotalAcumulado(): number {
        return this.acPeso;
    }
    
}
