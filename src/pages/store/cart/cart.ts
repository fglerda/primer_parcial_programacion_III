import type { CartItem } from "../../../types/product";
import { removeUser, getUSer } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

// Guard
const usuario = getUSer();
if (!usuario) {
    navigate("/src/pages/auth/login/login.html");
}

// Logout
const btnLogout = document.getElementById("btnLogout");
btnLogout?.addEventListener("click", () => {
    removeUser();
    navigate("/src/pages/auth/login/login.html");
});

// Referencias al DOM
const contenedor = document.getElementById("contenedor-carrito");
const totalSpan = document.getElementById("total");
const btnVaciar = document.getElementById("btnVaciar");

// Obtener carrito del localStorage .
const obtenerCarrito = (): CartItem[] => {
    const raw = localStorage.getItem("carrito");
    return raw ? JSON.parse(raw) : [];
};

// Guardar carrito ..
const guardarCarrito = (carrito: CartItem[]) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
};

// Calcular total ...
const calcularTotal = (carrito: CartItem[]): number => {
    return carrito.reduce((acc, item) => acc + item.producto.precio * item.cantidad, 0);
};

// Renderizar carrito ....
const renderizarCarrito = () => {
    const carrito = obtenerCarrito();

    if (!contenedor) return;
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío.</p>";
        if (totalSpan) totalSpan.textContent = "0.00";
        return;
    }

    carrito.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("carrito-item");
        div.innerHTML = `
            <img src="${item.producto.imagen}" alt="${item.producto.nombre}">
            <div>
                <h3>${item.producto.nombre}</h3>
                <p>Precio: $${item.producto.precio}</p>
                <p>Cantidad: 
                    <button class="btn-restar" data-index="${index}">-</button>
                    <span>${item.cantidad}</span>
                    <button class="btn-sumar" data-index="${index}">+</button>
                </p>
                <p>Subtotal: $${(item.producto.precio * item.cantidad).toFixed(2)}</p>
            </div>
            <button class="btn-eliminar" data-index="${index}">❌</button>
        `;
        contenedor.appendChild(div);
    });

    // Total
    if (totalSpan) {
        totalSpan.textContent = calcularTotal(carrito).toFixed(2);
    }

    // Eventos botones ...
    document.querySelectorAll(".btn-sumar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = parseInt((e.target as HTMLElement).dataset.index || "0");
            const carrito = obtenerCarrito();
            carrito[index].cantidad++;
            guardarCarrito(carrito);
            renderizarCarrito();
        });
    });

    document.querySelectorAll(".btn-restar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = parseInt((e.target as HTMLElement).dataset.index || "0");
            const carrito = obtenerCarrito();
            if (carrito[index].cantidad > 1) {
                carrito[index].cantidad--;
            } else {
                carrito.splice(index, 1);
            }
            guardarCarrito(carrito);
            renderizarCarrito();
        });
    });

    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = parseInt((e.target as HTMLElement).dataset.index || "0");
            const carrito = obtenerCarrito();
            carrito.splice(index, 1);
            guardarCarrito(carrito);
            renderizarCarrito();
        });
    });
};

// Vaciar carrito ....
btnVaciar?.addEventListener("click", () => {
    guardarCarrito([]);
    renderizarCarrito();
});

// Inicio
renderizarCarrito();