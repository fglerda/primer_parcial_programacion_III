//Logica principal del catalogo
import { getProducts, getCategories, initProducts } from "../../../data/data";
import type { Product } from "../../../types/product";
import type { CartItem } from "../../../types/product";
import { removeUser, getUSer } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";


initProducts();
// Guard: solo clientes autenticados
const usuario = getUSer();
if (!usuario) {
    navigate("/src/pages/auth/login/login.html");
}
// Mostrar link admin solo si es admin
if (usuario) {
    const userData = JSON.parse(usuario);
    if (userData.role === "admin") {
        const nav = document.querySelector("nav ul");
        const li = document.createElement("li");
        li.innerHTML = `<a href="/src/pages/admin/home/home.html">Panel Admin</a>`;
        nav?.appendChild(li);
    }
}

// Logout .
const btnLogout = document.getElementById("btnLogout");
btnLogout?.addEventListener("click", () => {
    removeUser();
    navigate("/src/pages/auth/login/login.html");
});

// Referencias al DOM
const contenedor = document.getElementById("contenedor-productos");
const listaCategorias = document.getElementById("lista-categorias");
const inputBusqueda = document.getElementById("buscarProducto") as HTMLInputElement;
const formBusqueda = document.getElementById("form-busqueda");
const btnLimpiar = document.getElementById("btnLimpiar");

// Cargar categorías ..
const cargarCategorias = () => {
    const categorias = getCategories();
    categorias.forEach(cat => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="#" data-categoria="${cat.nombre}">${cat.nombre}</a>`;
        listaCategorias?.appendChild(li);
    });

    // Evento de filtrado por categoría
    listaCategorias?.addEventListener("click", (e) => {
        const target = e.target as HTMLAnchorElement;
        if (target.tagName === "A") {
            e.preventDefault();
            const categoria = target.dataset.categoria;
            if (categoria === "todas") {
                renderizarProductos(getProducts());
            } else {
                const filtrados = getProducts().filter(p => p.categoria.nombre === categoria);
                renderizarProductos(filtrados);
            }
        }
    });
};

// Agregar al carrito .
const agregarAlCarrito = (producto: Product) => {
    const carritoRaw = localStorage.getItem("carrito");
    const carrito: CartItem[] = carritoRaw ? JSON.parse(carritoRaw) : [];

    const itemExistente = carrito.find(item => item.producto.id === producto.id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ producto, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(`✅ ${producto.nombre} agregado al carrito`);
};

// Renderizar productos
const renderizarProductos = (lista: Product[]) => {
    if (!contenedor) return;
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos.</p>";
        return;
    }

    lista.forEach(producto => {
        const article = document.createElement("article");
        article.classList.add("tarjeta-producto");
        article.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p><strong>Precio: $${producto.precio}</strong></p>
            <button class="btn-agregar">Agregar al carrito</button>
        `;
        article.querySelector(".btn-agregar")?.addEventListener("click", () => {
            agregarAlCarrito(producto);
        });
        contenedor.appendChild(article);
    });
};

// Búsqueda .
formBusqueda?.addEventListener("submit", (e) => {
    e.preventDefault();
    const termino = inputBusqueda.value.toLowerCase().trim();
    const filtrados = getProducts().filter(p =>
        p.nombre.toLowerCase().includes(termino) ||
        p.categoria.nombre.toLowerCase().includes(termino)
    );
    renderizarProductos(filtrados);
});

// Limpiar búsqueda .
btnLimpiar?.addEventListener("click", () => {
    inputBusqueda.value = "";
    renderizarProductos(getProducts());
});

// Inicio
cargarCategorias();
renderizarProductos(getProducts());