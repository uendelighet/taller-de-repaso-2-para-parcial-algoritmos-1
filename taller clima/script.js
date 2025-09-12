// Selecciona el contenedor donde se van a insertar las tarjetas de clima
const weatherGrid = document.getElementById("weatherGrid");

// Usa fetch() para leer el archivo clima.json
fetch("clima.json")
  // Convierte la respuesta en formato JSON
  .then(response => response.json())
  .then(data => {
    // Recorre el array de ciudades dentro del JSON
    data.ciudades.forEach(ciudad => {

      // Crea un nuevo div para la tarjeta
      const card = document.createElement("div");
      // Le agrega la clase "card" para aplicar estilos
      card.classList.add("card");

      // Inserta el contenido HTML de la tarjeta usando los datos de la ciudad
      card.innerHTML = `
        <h2>${ciudad.ciudad}</h2>
        <img src="${ciudad.icono}" alt="${ciudad.descripcion}">
        <div class="temperature">${ciudad.temperatura}</div>
        <div class="description">${ciudad.descripcion}</div>
        <div class="details">
          <p>Humedad: ${ciudad.humedad}</p>
          <p>Viento: ${ciudad.viento}</p>
        </div>
        <button id="btn-reseñas">Mostrar reseñas</button>
        <button id="btn-carrito">Agregar al carrito</button>
      `;

      // Selecciona el botón y el contenedor de detalles de esta tarjeta
      const btn = card.querySelector("button");
      const details = card.querySelector(".details");

      // Agrega un evento al botón para mostrar/ocultar detalles
      btn.addEventListener("click", () => {
        // Verifica si los detalles están visibles
        const visible = details.style.display === "block";
        // Si están visibles, los oculta. Si están ocultos, los muestra
        details.style.display = visible ? "none" : "block";
        // Cambia el texto del botón según el estado
        btn.textContent = visible ? "Mostrar Detalles" : "Ocultar Detalles";
      });

      // Inserta la tarjeta en el contenedor principal
      weatherGrid.appendChild(card);
    });
  })
  // Si ocurre un error al cargar el JSON, lo muestra en la consola
  .catch(error => console.error("Error cargando JSON:", error));
