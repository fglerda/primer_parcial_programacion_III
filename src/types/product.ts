import type{ Icategoria } from "./categoria";

export interface Product {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    categoria: Icategoria;
    imagen: string;
}

export interface CartItem {
    producto: Product;
    cantidad: number;
}