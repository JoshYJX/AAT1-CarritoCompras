'use strict';

// ============================================================
// PROTEGER ACCESO
// ============================================================

if (!localStorage.getItem('usuario')) {
    window.location.href = 'login.html';
}

// ============================================================
// MOSTRAR USUARIO
// ============================================================

$(document).ready(function () {

    const usuario = localStorage.getItem('usuario');

    if (usuario) {
        $('#usuarioActivo').text(
            `👤 Usuario: ${usuario}`
        );
    }

});

// ============================================================
// CERRAR SESIÓN
// ============================================================

$('#btnLogout').on('click', function () {

    Swal.fire({
        title: 'Cerrar sesión',
        text: '¿Seguro que deseas cerrar sesión?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Sí',
        cancelButtonText: 'No'
    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.removeItem('usuario');

            window.location.href = 'login.html';

        }

    });

});

// ============================================================
// CONSTANTES
// ============================================================

const TASA_IVA = 0.12;
const DESCUENTO_CODIGO = 0.15;
const CODIGO_VALIDO = 'INTECAP2026';

// ============================================================
// CATÁLOGO
// ============================================================

const CATALOGO = [

    {
        id: 1,
        nombre: 'Laptop',
        precio: 3500,
        imagen: 'images/Laptop.jpg'
    },

    {
        id: 2,
        nombre: 'Mouse',
        precio: 85,
        imagen: 'images/Mouse.jpg'
    },

    {
        id: 3,
        nombre: 'Teclado',
        precio: 150,
        imagen: 'images/Teclado.jpg'
    },

    {
        id: 4,
        nombre: 'Monitor',
        precio: 1200,
        imagen: 'images/Monitor.jpg'
    },

    {
        id: 5,
        nombre: 'Audifonos',
        precio: 200,
        imagen: 'images/Audifonos.jpg'
    },

    {
        id: 6,
        nombre: 'Webcam',
        precio: 350,
        imagen: 'images/Webcam.jpg'
    },

    {
        id: 7,
        nombre: 'Impresora',
        precio: 750,
        imagen: 'images/Impresora.jpg'
    },

    {
        id: 8,
        nombre: 'Memoria USB',
        precio: 65,
        imagen: 'images/USB.jpg'
    }

];

// ============================================================
// VARIABLES
// ============================================================

let carrito = [];
let descuentoActivo = false;

// ============================================================
// AGREGAR AL CARRITO
// ============================================================

function agregarAlCarrito(id) {

    const producto = CATALOGO.find(
        p => p.id === id
    );

    const existe = carrito.find(
        item => item.productoId === id
    );

    if (existe) {

        existe.cantidad++;

    } else {

        carrito.push({

            productoId: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1

        });

    }

    renderizarCarrito();

    $('#itemsCarrito')
        .hide()
        .fadeIn(300);

}

// ============================================================
// CAMBIAR CANTIDAD
// ============================================================

function cambiarCantidad(productoId, cambio) {

    const item = carrito.find(
        item => item.productoId === productoId
    );

    if (!item) {
        return;
    }

    item.cantidad += cambio;

    if (item.cantidad <= 0) {

        carrito = carrito.filter(
            item => item.productoId !== productoId
        );

    }

    renderizarCarrito();

}

// ============================================================
// ELIMINAR PRODUCTO
// ============================================================

function eliminarDelCarrito(id) {

    carrito = carrito.filter(
        item => item.productoId !== id
    );

    renderizarCarrito();

    $('#itemsCarrito')
        .slideUp(150)
        .slideDown(300);

}

// ============================================================
// SUBTOTAL
// ============================================================

function calcularSubtotal() {

    return carrito.reduce(

        (acc, item) =>

            acc +
            (item.precio * item.cantidad),

        0

    );

}

// ============================================================
// TOTAL
// ============================================================

function calcularTotal() {

    const subtotal = calcularSubtotal();

    const descuento = descuentoActivo
        ? subtotal * DESCUENTO_CODIGO
        : 0;

    const base = subtotal - descuento;

    const iva = base * TASA_IVA;

    const total = base + iva;

    return {
        subtotal,
        descuento,
        iva,
        total
    };

}

// ============================================================
// RENDERIZAR CARRITO
// ============================================================

function renderizarCarrito() {

    const cont =
        document.getElementById(
            'itemsCarrito'
        );

    cont.innerHTML = '';

    if (carrito.length === 0) {

        cont.innerHTML =
            '<p>El carrito está vacío.</p>';

    }

    carrito.forEach(item => {

        cont.innerHTML += `

        <div class="item-carrito">

            <div class="carrito-producto">
                <img
                    src="${item.imagen}"
                    alt="${item.nombre}"
                    class="carrito-imagen">
                <h4>${item.nombre}</h4>
            </div>

            <div class="control-cantidad">

                <button
                    class="btn-cantidad"
                    onclick="cambiarCantidad(${item.productoId}, -1)">
                    -
                </button>

                <span class="cantidad">
                    ${item.cantidad}
                </span>

                <button
                    class="btn-cantidad"
                    onclick="cambiarCantidad(${item.productoId}, 1)">
                    +
                </button>

            </div>

            <p>
                Subtotal:
                Q${(
                    item.precio *
                    item.cantidad
                ).toFixed(2)}
            </p>

            <button
                onclick="eliminarDelCarrito(${item.productoId})">

                Eliminar

            </button>

        </div>

        `;

    });

    const t = calcularTotal();

    $('#subtotal').text(`Q${t.subtotal.toFixed(2)}`);
    $('#descuento').text(`Q${t.descuento.toFixed(2)}`);
    $('#iva').text(`Q${t.iva.toFixed(2)}`);
    $('#total').text(`Q${t.total.toFixed(2)}`);

    document.getElementById(
        'btnPedido'
    ).disabled = carrito.length === 0;

}

// ============================================================
// RENDERIZAR CATÁLOGO
// ============================================================

function renderizarCatalogo() {

    const listaProductos =
        document.getElementById(
            'listaProductos'
        );

    listaProductos.innerHTML = '';

    CATALOGO.forEach(producto => {

        listaProductos.innerHTML += `

        <div class="producto">

            <div class="producto-imagen">
                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}">
            </div>

            <h3>${producto.nombre}</h3>

            <p>
                Q${producto.precio.toFixed(2)}
            </p>

            <button
                onclick="agregarAlCarrito(${producto.id})">

                Agregar

            </button>

        </div>

        `;

    });

    $('.producto')
        .hide()
        .each(function (i) {

            $(this)
                .delay(i * 100)
                .fadeIn(300);

        });

}

// ============================================================
// DESCUENTO
// ============================================================

$('#btnAplicarCodigo').on('click', function () {

    const codigo =
        $('#codigoDescuento').val();

    const mensaje =
        $('#mensajeCodigo');

    if (
        codigo.trim().toUpperCase() ===
        CODIGO_VALIDO
    ) {

        descuentoActivo = true;

        mensaje
            .text('✅ Código aplicado')
            .css('color', 'green')
            .hide()
            .fadeIn();

        renderizarCarrito();

    } else {

        mensaje
            .text('❌ Código inválido')
            .css('color', 'red')
            .hide()
            .fadeIn();

    }

});

// ============================================================
// REALIZAR PEDIDO
// ============================================================

$('#btnPedido').on('click', function () {

    if (carrito.length === 0) {

        Swal.fire({
            icon: 'warning',
            title: 'Carrito vacío',
            text: 'Agrega productos antes de realizar un pedido.'
        });

        return;
    }

    const t = calcularTotal();

    Swal.fire({
        icon: 'success',
        title: 'Pedido realizado',
        html: `
            <b>Productos:</b> ${carrito.length}<br>
            <b>Total:</b> Q${t.total.toFixed(2)}<br><br>
            Gracias por comprar.
        `
    });

    carrito = [];
    descuentoActivo = false;

    renderizarCarrito();

});

// ============================================================
// INICIO
// ============================================================

renderizarCatalogo();
renderizarCarrito();

console.log('🛒 Carrito cargado correctamente');