export default class Cl_bodega {
    constructor(n, pGr, pBs) {
        this._nombre = n;
        this._pesoGr = pGr;
        this._precioBs = pBs;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set pesoGr(pGr) {
        this._pesoGr = pGr;
    }
    get pesoGr() {
        return this._pesoGr;
    }
    set precioBs(pBs) {
        this._precioBs = pBs;
    }
    get precioBs() {
        return this._precioBs;
    }
    precioKg() {
        return (this._precioBs / this._pesoGr) * 1000;
    }
}
