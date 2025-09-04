// 📝 Ejercicio propuesto: Lista de compras

/* Crea una aplicación que maneje una lista de compras.

1. Selecciona los elementos principales del DOM:
   ○ Usa document.getElementById() para obtener referencias al input de producto,
     al input de cantidad, al botón de "Agregar" y a la lista (ul) donde se mostrarán
     los productos. Almacena estas referencias en constantes.
     */

    const agregarBoton = document.getElementById("btn-agregar")
    const contenedorCompras = document.getElementById("lista-compras")
    
    
     /*
2. Crea la lógica para agregar un producto:
   ○ Define una función llamada createProductElement(nombre, cantidad) que reciba 
     el nombre y la cantidad del producto.

     */
    function createProductElement(nombre, cantidad) {
     const productItem = document.createElement("li");
  li.classList.add(".product-item"); // Clase para poder darle estilo
  li.textContent = nombre + " " + cantidad;

    const btnEliminar = document.createElement("buttonDelete");
  btn.classList.add("delete-btn"); // Clase para estilo
  btn.textContent = "Eliminar"; 
    
    const btnChulito = document.createElement("buttonChulito");
  btn.classList.add(".check-btn")
  btn.textContent = "Comprado"; 
    
  btnEliminar.addEventListener("click", () => {
    li.remove();   // Quitamos la tarea del DOM
    save();   // Actualizamos la lista guardada
  });

   btnChulito.addEventListener("click", () => {
  li.classList.toggle("purchased"); // Alterna la clase "purchased"
  save(); // Actualiza la lista guardada en localStorage
});



  

    }
    
     /*
   ○ Esta función debe crear un <li> con la clase .product-item.
   ○ Dentro del <li> debe ir el texto con el formato: "nombre (cantidad)".
   ○ Agrega también un botón de "Eliminar" con clase .delete-btn y un botón "✔" 
     con clase .check-btn para marcar como comprado.
   ○ El botón de "Eliminar" debe borrar el producto del DOM.
   ○ El botón "✔" debe alternar una clase .purchased en el <li> para tachar el texto.

3. Implementa el evento (clic) del botón "Agregar":
   ○ Obtén los valores de los inputs de producto y cantidad.
   ○ Si ambos valores no están vacíos, llama a createProductElement() y agrega
     el nuevo <li> al <ul>.
   ○ Limpia los inputs.
   */
  function agregaCompra() {
  const cantidad = contenedorCompras.value.trim(); // Quitamos espacios extra
  if (cantidad !== "") {
    const productoCantidad = createProductElement(cantidad); // Creamos la tarea
    li.appendChild(contenedorCompras);            // La agregamos a la lista
    li.value = "";                   // Limpiamos el campo de texto
    saveTasks();                             // Guardamos los cambios
  } }


  function sum(x, y){
    return x + y
  }
  /*

  

4. Guarda la lista en localStorage:
   ○ Crea una función saveList() que obtenga todos los productos del DOM.
   ○ Convierte cada producto en un objeto { texto, comprado }.
   ○ Guarda el array en localStorage usando JSON.stringify().

5. Carga la lista al iniciar:
   ○ Crea una función loadList() que recupere la lista desde localStorage.
   ○ Usa JSON.parse() para convertir la cadena en array.
   ○ Recorre el array y crea cada producto en el DOM con createProductElement().
   ○ Si un producto tiene comprado = true, agrégale la clase .purchased.

6. Llama a loadList() al final del archivo para que se carguen los productos al abrir la página.
*/
