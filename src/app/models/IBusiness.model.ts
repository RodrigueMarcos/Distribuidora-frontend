export interface IBusiness {
    negocioId: number;
    nombre: string;
    calle: string;
    altura: string;
    observación: string;
    telefono: string;
    clienteId: number;
    barrioId: number;
}

export interface IBusinessList {
    negocioId: number;
    nombre: string;
    calle: string;
    altura: string;
}