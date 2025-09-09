export default class Cl_bodega {
    private _nombre: string;
    private _pesoGr: number;
    private _precioBs: number;

    constructor(n: string, pGr: number, pBs: number) {
        this._nombre = n;
        this._pesoGr = pGr;
        this._precioBs = pBs;
    }
    
    set nombre(n: string) {
        this._nombre = n;
    }
    get nombre(): string {
        return this._nombre;
    }
    set pesoGr(pGr: number) {
        this._pesoGr = pGr;
    }
    get pesoGr(): number {
        return this._pesoGr;
    }
    set precioBs(pBs: number) {
        this._precioBs = pBs;
    }
    get precioBs(): number {
        return this._precioBs;
    }

    precioKg(): number {
        return (this._precioBs / this._pesoGr) * 1000;
    }
}