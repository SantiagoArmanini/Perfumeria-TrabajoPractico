function obtenerCarrito() {
    const datosGuardados = sessionStorage.getItem("carrito");

    if(datosGuardados === null) {
        return [];
    }

    const carrito = JSON.parse(datosGuardados);
    return carrito;
}

function guardarCarrito(carrito) {
    const carritoComoTexto = JSON.stringify(carrito);
    sessionStorage.setItem("carrito", carritoComoTexto);
    actualizarContadorCarrito(carrito);
}

function agregarAlCarrito(producto, cantidad) {
    if(sessionStorage.getItem("sesionIniciada") !== "true") {
        return false;
    }
    const carrito = obtenerCarrito();

    let productoExistente = null;

    carrito.forEach(function (item) {
        if (item.id === producto.id) {
            productoExistente = item;
        }
    });

    if(productoExistente !== null) {
        productoExistente.cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            precio: producto.precio,
            categoria: producto.categoria,
            imagen: producto.imagen,
            cantidad: cantidad
        });
    }
    guardarCarrito(carrito);
    return true;
}

function actualizarContadorCarrito(carrito) {
    const contador = document.getElementById("contador-carrito");

    if (!contador) {
        return;
    }

    let unidades = 0;

    carrito.forEach(function (producto) {
        unidades += producto.cantidad;
    });

    contador.textContent = `(${unidades})`;
}

document.addEventListener("DOMContentLoaded", function () {
    actualizarContadorCarrito(obtenerCarrito());
});