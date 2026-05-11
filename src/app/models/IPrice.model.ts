export interface IPrice {
    id: number;
    idProducto: number;
    precioCosto: number;
    precioVenta: number;
    fechaDesde: Date;
}



export interface IPriceResponse {
    message: string;
    data: IPrice[];
   
}