export interface Icategory {
    idCategoria: number;
    descripcion: string;
    fechaCreacion: Date;
}

export interface IcategoryResponse{
    message: string;
    data: Icategory | null; // Definimos que puede ser nulo
}
