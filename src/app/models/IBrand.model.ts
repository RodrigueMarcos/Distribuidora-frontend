export interface Ibrand {
    idMarca: number;
    descripcion: string;
    fechaCreacion: Date;
}

export interface IbrandResponse{
    message: string;
    data: Ibrand | null; // Definimos que puede ser nulo
}