console.log("Abbey Shop cargada. Escribí iniciar() y presioná Enter para comenzar.");

function iniciar() {
    console.clear();
    console.log("Bienvenido a Abbey Shop");
    menu();
}

class Producto {
    constructor(id, nombre, precio, stock, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;     // número (sin "$" ni puntos)
        this.stock = stock;
        this.categoria = categoria;
    }
}

const productos = [
    new Producto(1, "Discografia COMPLETA Vinilo", 900000, 3, "Musica"),
    new Producto(2, "Discografia COMPLETA", 650000, 5, "Musica"),
    new Producto(3, "Bundle de merch", 30000, 10, "Merch"),
    new Producto(4, "Abbey Shop Mockups", 25000, 0, "Digital")
];

let carrito = [];

const formatearPrecio = (valor) => "$" + valor.toLocaleString("es-AR");

function buscarProducto(id) {
    return productos.find((p) => p.id === id);
}


function productosDisponibles() {
    return productos.filter((p) => p.stock > 0);
}

function buscarEnCarrito(id) {
    return carrito.find((item) => item.id === id);
}

function hayProblemaDeStock() {
    return carrito.some((item) => {
        const producto = buscarProducto(item.id);
        return item.cantidad > producto.stock;
    });
}
function totalCarrito() {
    return carrito.reduce((acc, item) => {
        const producto = buscarProducto(item.id);
        return acc + producto.precio * item.cantidad;
    }, 0);
}

function resumenCarrito() {
    return carrito.map((item) => {
        const p = buscarProducto(item.id);
        return `${p.nombre} x${item.cantidad} = ${formatearPrecio(p.precio * item.cantidad)}`;
    });
}

function agregarAlCarrito(id, cantidad) {
    const producto = buscarProducto(id);

    if (!producto) {
        alert("Ese producto no existe.");
        return;
    }
    if (producto.stock <= 0) {
        alert(`"${producto.nombre}" no tiene stock.`);
        return;
    }

    const enCarrito = buscarEnCarrito(id);
    const cantidadActual = enCarrito ? enCarrito.cantidad : 0;

    if (cantidadActual + cantidad > producto.stock) {
        alert(`Stock insuficiente. Quedan ${producto.stock} unidad(es) y ya tenés ${cantidadActual} en el carrito.`);
        return;
    }

    if (enCarrito) {
        enCarrito.cantidad += cantidad;
    } else {
        carrito.push({ id: id, cantidad: cantidad });
    }
    console.log(`Agregado: ${producto.nombre} x${cantidad}`);
}

function quitarDelCarrito(id, cantidad) {
    const enCarrito = buscarEnCarrito(id);

    if (!enCarrito) {
        alert("Ese producto no está en tu carrito.");
        return;
    }

    if (cantidad >= enCarrito.cantidad) {
        carrito = carrito.filter((item) => item.id !== id);
        console.log("Producto eliminado del carrito.");
    } else {
        enCarrito.cantidad -= cantidad;
        console.log(`Se quitaron ${cantidad} unidad(es).`);
    }
}

function verCarrito() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    const lineas = resumenCarrito();
    console.log("--- CARRITO ---");
    lineas.forEach((linea) => console.log(linea)); // forEach
    console.log("TOTAL: " + formatearPrecio(totalCarrito()));

    alert(lineas.join("\n") + "\n\nTOTAL: " + formatearPrecio(totalCarrito()));
}

function comprar() {
    if (carrito.length === 0) {
        alert("No hay nada en el carrito para comprar.");
        return;
    }
    if (hayProblemaDeStock()) {
        alert("Algún producto ya no tiene stock suficiente. Revisá tu carrito.");
        return;
    }

    const total = totalCarrito();
    const confirmar = confirm(
        resumenCarrito().join("\n") + "\n\nTOTAL: " + formatearPrecio(total) + "\n\n¿Confirmás la compra?"
    );
    if (!confirmar) return;

    carrito.forEach((item) => {
        const producto = buscarProducto(item.id);
        producto.stock -= item.cantidad;
    });

    console.log("--- COMPRA REALIZADA ---");
    console.log("Total pagado: " + formatearPrecio(total));
    alert("¡Compra realizada! Total: " + formatearPrecio(total));
    carrito = [];
}


function listarProductos() {
    return productos
        .map((p) => {
            const estado = p.stock > 0 ? `stock: ${p.stock}` : "SIN STOCK";
            return `${p.id}. ${p.nombre} - ${formatearPrecio(p.precio)} (${estado})`;
        })
        .join("\n");
}

function pedirCantidad() {
    const cantidad = parseInt(prompt("¿Qué cantidad?"));
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida.");
        return null;
    }
    return cantidad;
}

function menu() {
    let salir = false;

    while (!salir) {
        const respuesta = prompt(
            "ABBEY SHOP\n\n" +
            listarProductos() +
            "\n\nA. Agregar al carrito\nB. Quitar del carrito\nC. Ver carrito y total\nD. Comprar\nE. Ver solo productos con stock\nF. Salir"
        );

        if (respuesta === null) {
            salir = true;
            continue;
        }

        const opcion = respuesta.trim().toUpperCase();

        if (opcion === "F") {
            salir = true;
            continue;
        }

        switch (opcion) {
            case "A": {
                const id = parseInt(prompt("ID del producto a agregar:"));
                const cantidad = pedirCantidad();
                if (cantidad !== null) agregarAlCarrito(id, cantidad);
                break;
            }
            case "B": {
                const id = parseInt(prompt("ID del producto a quitar:"));
                const cantidad = pedirCantidad();
                if (cantidad !== null) quitarDelCarrito(id, cantidad);
                break;
            }
            case "C":
                verCarrito();
                break;
            case "D":
                comprar();
                break;
            case "E": {
                const disponibles = productosDisponibles();
                console.log("Productos con stock:", disponibles);
                alert(disponibles.map((p) => `${p.id}. ${p.nombre} (${p.stock})`).join("\n"));
                break;
            }
            default:
                alert("Opción inválida.");
        }
    }
    console.log("¡Gracias por visitar Abbey Shop!");
}
