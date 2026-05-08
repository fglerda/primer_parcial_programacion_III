//Productos del sistema
import type { Product } from "../types/product";
import type { Icategoria } from "../types/categoria";

const PRODUCTS_DEFAULT: Product[] = [
    {
        id: 1,
        nombre: "Hamburguesa Clásica",
        descripcion: "Carne de res, queso cheddar, lechuga, tomate y salsa especial.",
        precio: 8.99,
        categoria: { nombre: "Hamburguesas" },
        imagen: "/assets/hamburguesaClasica.jpg"
    },
    {
        id: 2,
        nombre: "Hamburguesa con papas",
        descripcion: "Hamburguesa clásica acompañada de papas fritas.",
        precio: 10.99,
        categoria: { nombre: "Hamburguesas" },
        imagen: "/assets/hamburguesaConPapas.jpg"
    },
    {
        id: 3,
        nombre: "Pizza Pepperoni",
        descripcion: "Pizza con salsa de tomate, queso mozzarella y pepperoni.",
        precio: 12.99,
        categoria: { nombre: "Pizzas" },
        imagen: "/assets/pizzaPepperoni.jpg"
    },
    {
        id: 4,
        nombre: "Pizza Muzzarella",
        descripcion: "Pizza con salsa de tomate, queso mozzarella y albahaca.",
        precio: 11.99,
        categoria: { nombre: "Pizzas" },
        imagen: "/assets/pizzaMuzzarella.jpg"
    },
    {
        id: 5,
        nombre: "Empanada de Carne",
        descripcion: "Empanada rellena de carne, cebolla y especias.",
        precio: 2.50,
        categoria: { nombre: "Empanadas" },
        imagen: "/assets/empanadaDeCarne.jpg"
    },
    {
        id: 6,
        nombre: "Empanada de Jamón y Queso",
        descripcion: "Empanada rellena de jamón y queso.",
        precio: 2.50,
        categoria: { nombre: "Empanadas" },
        imagen: "/assets/empanadaDeJamonYQueso.jpg"
    },
    {
        id: 7,
        nombre: "Coca-Cola",
        descripcion: "Bebida gaseosa de cola.",
        precio: 1.99,
        categoria: { nombre: "Bebidas" },
        imagen: "/assets/cocaCola.jpg"
    },
    {
        id: 8,
        nombre: "Agua Mineral",
        descripcion: "Agua mineral sin gas.",
        precio: 0.99,
        categoria: { nombre: "Bebidas" },
        imagen: "/assets/aguaMineral.jpg"
    },
    {
        id: 9,
        nombre: "Cerveza Artesanal",
        descripcion: "Cerveza artesanal de trigo con notas cítricas.",
        precio: 3.50,
        categoria: { nombre: "Bebidas" },
        imagen: "/assets/cervezaArtesanal.jpg"
    }
];

// Inicializa localStorage con productos default si está vacío .
export const initProducts = (): void => {
    const raw = localStorage.getItem("productos");
    if (!raw) {
        localStorage.setItem("productos", JSON.stringify(PRODUCTS_DEFAULT));
    }
};

// Obtiene todos los productos desde localStorage .
export const getProducts = (): Product[] => {
    const raw = localStorage.getItem("productos");
    return raw ? JSON.parse(raw) : PRODUCTS_DEFAULT;
};

// Agrega un producto nuevo .
export const addProduct = (producto: Product): void => {
    const productos = getProducts();
    localStorage.setItem("productos", JSON.stringify([...productos, producto]));
};

// Obtiene categorías únicas desde los productos
export const getCategories = (): Icategoria[] => {
    const productos = getProducts();
    const nombres = [...new Set(productos.map(p => p.categoria.nombre))];
    return nombres.map(nombre => ({ nombre }));
};
