//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado !== null) {
        return JSON.parse(carritoGuardado);
    } else {
        return [];
    }
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    console.log(carrito)
    let carritoJSON = JSON.stringify(carrito)
    localStorage.setItem('carrito', carritoJSON)
    actualizarContadorCarrito();
}

//--- Funcion que actualiza el contador de productos en el carrito ---//
function actualizarContadorCarrito()
{
    let carrito = obtenerCarrito();

    let cantidadCarrito = 0;
    carrito.forEach(elemento => {
        cantidadCarrito += elemento.cantidad;
    });

    let contenedorCantidadCarrito = document.getElementById('cantidad-carrito');
    contenedorCantidadCarrito.innerHTML = cantidadCarrito;
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let li = elementoClickeado.parentElement;
    let nombre = li.querySelector(".nombre-producto").textContent;
    let precio = li.querySelector(".precio-producto").textContent;
    let producto = {
        nombre: nombre,
        precio: precio,
        cantidad: 1
    }
    let productoExistente = carrito.find(elementoCarrito => elementoCarrito.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad += 1;
        alert(`Un/una: ${nombre} fue agregado al carrito`);
        guardarCarrito(carrito)
    } else {
        carrito.push(producto);
        alert(`Un/una: ${nombre} fue agregado al carrito`);
        guardarCarrito(carrito)
    }
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let li = elementoClickeado.parentElement;
    let nombre = li.querySelector(".nombre-producto").textContent;

    if (carrito.length === 0) {
        alert("No hay ningún producto guardado en el carrito");
        return;
    }

    let productoExistente = carrito.find(elementoCarrito => elementoCarrito.nombre === nombre);

    if (productoExistente) {
        productoExistente.cantidad -= 1;
        console.log(productoExistente);
        if (productoExistente.cantidad >= 1) {
            alert(`Un/una: ${nombre} fue eliminado del carrito`);
            guardarCarrito(carrito)
        }
        if (productoExistente.cantidad <= 0) {
            alert(`Un/una: ${nombre} fue eliminado del carrito`);
            carrito = carrito.filter(elemento => elemento.cantidad !== 0);
            guardarCarrito(carrito);
        }
    } else {
        alert(`No hay mas ${nombre} en el carrito`);
    }
}

//--- Funcion para ordenar productos de mayor a menor precio ---//
function ordenarMayorAMenor(e)
{
    
}

//--- Funcion para ordenar productos de menor a mayor precio ---//
function ordenarMenorAMayor(e)
{

}

//--- Funcion para mostrar/ocultar las calorías de las hamburguesas ---//
function toggleCalorias(e)
{
    let elementoClickeado = e.target;
    let li = elementoClickeado.parentElement;
    let parrafoCalorias = li.querySelector(".calorias-producto");

    if (parrafoCalorias.style.display === "none") {
        parrafoCalorias.style.display = "block";
    } else {
        parrafoCalorias.style.display = "none";
    }
}

let carrito = obtenerCarrito();

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");
    const botonesOrdenarMayor = document.querySelectorAll(".btn-ordenar-mayor");
    const botonesOrdenarMenor = document.querySelectorAll(".btn-ordenar-menor");
    const botonesCalorias = document.querySelectorAll(".btn-calorias");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
    botonesOrdenarMayor.forEach(btn => btn.addEventListener("click", ordenarMayorAMenor));
    botonesOrdenarMenor.forEach(btn => btn.addEventListener("click", ordenarMenorAMayor));
    botonesCalorias.forEach(btn => btn.addEventListener("click", toggleCalorias));

    // Actualizar el contador al cargar la página
    actualizarContadorCarrito();
});
