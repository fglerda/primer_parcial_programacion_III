import { checkAuhtUser, logout } from "../../../utils/auth";
import { getProducts, addProduct, initProducts } from "../../../data/data";
import type { Product } from "../../../types/product";

// Guard
const initPage = () => {
    checkAuhtUser(
        "/src/pages/auth/login/login.html",
        "/src/pages/admin/home/home.html",
        "admin"
    );
};
initPage();

// Logout
const buttonLogout = document.getElementById("logoutButton") as HTMLButtonElement;
buttonLogout?.addEventListener("click", () => {
    logout();
});

// Inicializar productos
initProducts();

// Referencias DOM
const tbody = document.getElementById("tabla-productos");

// Renderizar tabla
const renderizarTabla = () => {
    if (!tbody) return;
    tbody.innerHTML = "";

    const productos = getProducts();
    productos.forEach((producto) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${producto.id}</td>
            <td><img src="${producto.imagen}" alt="${producto.nombre}"></td>
            <td>${producto.nombre}</td>
            <td>${producto.categoria.nombre}</td>
            <td>$${producto.precio}</td>
            <td>
                <button class="btn-borrar" data-id="${producto.id}">Borrar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Eventos borrar
    document.querySelectorAll(".btn-borrar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = parseInt((e.target as HTMLElement).dataset.id || "0");
            const productos = getProducts();
            const actualizados = productos.filter(p => p.id !== id);
            localStorage.setItem("productos", JSON.stringify(actualizados));
            renderizarTabla();
        });
    });
};

// Agregar producto
const btnAgregar = document.getElementById("btnAgregar");
btnAgregar?.addEventListener("click", () => {
    const nombre = (document.getElementById("nombre") as HTMLInputElement).value.trim();
    const descripcion = (document.getElementById("descripcion") as HTMLInputElement).value.trim();
    const precio = parseFloat((document.getElementById("precio") as HTMLInputElement).value);
    const categoria = (document.getElementById("categoria") as HTMLInputElement).value.trim();
    const imagen = (document.getElementById("imagen") as HTMLInputElement).value.trim();

    if (!nombre || !descripcion || !precio || !categoria) {
        alert("Por favor completá todos los campos obligatorios.");
        return;
    }

    const productos = getProducts();
    const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;

    const nuevoProducto: Product = {
        id: nuevoId,
        nombre,
        descripcion,
        precio,
        categoria: { nombre: categoria },
        imagen: imagen || "/assets/default.jpg"
    };

    addProduct(nuevoProducto);
    renderizarTabla();
    alert(`✅ ${nombre} agregado correctamente`);
});

// Inicio
renderizarTabla();