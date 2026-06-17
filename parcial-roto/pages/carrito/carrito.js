function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado !== null) {
        return JSON.parse(carritoGuardado);
    } else {
        return [];
    }
}

function cargarProductosCarrito() 
{
    let carrito = obtenerCarrito();
    let valorTotal = 0;
    let tabla = document.getElementById("tabla-carrito");
    let precio = '';
    let precioNumero = 0;

    let filasHTML = `<tr class="fila-header-carrito">
        <td class="celda-header-tabla-carrito">Nombre del producto</td>
        <td class="celda-header-tabla-carrito">Cantidad</td>
        <td class="celda-header-tabla-carrito">Precio unitario</td>
    </tr>`;

    carrito.forEach(producto => {
        filasHTML += `<tr>
            <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>${producto.precio}</td>
        </tr>`;

        precio = producto.precio;
        precioNumero = precio.replace('$', '')

        valorTotal += precioNumero * producto.cantidad;
    });

    tabla.innerHTML = filasHTML;

    let contenedorPrecioTotal = document.getElementById('valor-final');
    contenedorPrecioTotal.innerHTML = `El valor final a pagar es de: $${valorTotal}`
}

function limpiarCarrito() 
{
    localStorage.clear();
    alert('Carrito limpiado correctamente');
    cargarProductosCarrito();
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});