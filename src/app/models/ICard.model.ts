export interface ICartItem {
  detalleVentaId: number;
  productoId: number;
  cantidad: number;
  precioUnitario: number;
}

export interface ICartItemResponse {
  message: string;
  data: ICartItem | null; // Definimos que puede ser nulo
}

export interface ISale {
  ventaId: number;
  fecha: Date;
  negocioId: number;
  detallesVentas: ICartItem[];
}