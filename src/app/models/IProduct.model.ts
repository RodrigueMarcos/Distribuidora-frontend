export interface Iproduct {
    id: number;
    nombre: string;
    fechaCreacion: Date;
    activo: Boolean;
    idCategoria: number;
    nombreCategoria: string;
    idMarca: number;
    nombreMarca: string;
    stock: number;
}

export interface IproductName {
    id: number;
    name: string;
}
export interface IProductsAvailable {
    id: number;
    name: string;
    price: number;
    stock: number;
}

export interface IproductResponse { 
    message: string;    
}