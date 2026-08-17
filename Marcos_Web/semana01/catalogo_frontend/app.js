const productos = [
    {
        id: 1,
        nombre: "Laptop",
        categoria: "Computadoras",
        precio: 2500
    },
    {
        id: 2,
        nombre: "Mouse",
        categoria: "Perifericos",
        precio: 80
    },
    {
        id: 3,
        nombre: "Teclado",
        categoria: "Perifericos",
        precio: 120
    },
    {
        id: 4,
        nombre: "Monitor",
        categoria: "Perifericos",
        precio: 900
    }
];

const contenedor = document.getElementById("productos");

function mostrarProductos() {
    contenedor.innerHTML = "";
    productos.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("producto");
        tarjeta.innerHTML = `
 <h3>${producto.nombre}</h3>
 <p class="precio">
 S/ ${producto.precio.toFixed(2)}
 </p>
 <button onclick="agregarProducto(${producto.id})">
 Agregar
 </button>
 `;
        contenedor.appendChild(tarjeta);
    });
}
mostrarProductos();

let carrito = [];
// Ahora crear:
function agregarProducto(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    document.getElementById("listar").innerHTML += `
<p>${producto.nombre} - S/ ${produc to.precio.toFixed(2)}</p>
    `;
    actualizarCarrito();
}

function actualizarCarrito() {
    const cantidad = carrito.length;
    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio,
        0
    );
    document.getElementById("cantidad")
        .textContent = cantidad;
    document.getElementById("total")
        .textContent = total.toFixed(2);
}

const botonVaciar = document.getElementById("vaciar");

botonVaciar.addEventListener("click", function () {
    for (let i = carrito.length - 1; i >= 0; i--) {
        carrito.splice(i, 1);
    }
    actualizarCarrito();
});

