const contenedorCompras = document.getElementById("contenedor-compras")
const liDeCompra = document.createElement("li")

const productos = [
  { id: 5245,
    name: "Sandwich",
    price: 85,
  },
  { id: 5264,
    name: "Helado",
    price: 52,
  },
  { id: 5214,
    name: "Macarrones",
    price: 33,
  },
]

let carrito = []

function mostrarArreglo () {
  productos.forEach(product => {
  const divParaCadaProducto = document.createElement("div");
  divParaCadaProducto.classList.add("div-producto-css");
  divParaCadaProducto.innerHTML = `
  <h3>${product.name}</h3>
  <h5>${product.price}</h5>
  <button class="add-to-cart-btn" data-id="${product.id}">Agregar al 
Carrito</button> `
contenedorCompras.appendChild(divParaCadaProducto);
;
  });
} mostrarArreglo();

const accionAgregar = document.querySelector("add-to-cart-btn")
accionAgregar.addEventListener("click", () => { 

