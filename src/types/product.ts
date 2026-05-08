import type{ Icategoria } from "./categoria";

export interface Product { //Estructura de productos
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    categoria: Icategoria;
    imagen: string;
}

export interface CartItem { //Producto + cantidad dentro del carrito
    producto: Product;
    cantidad: number;
}