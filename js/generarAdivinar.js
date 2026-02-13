function seleccionarPersonajeObjetivo() {
    
    const indiceAleatorio = Math.floor(Math.random() * personajes.length);
    const personajeElegido = personajes[indiceAleatorio];

    const contenedorObjetivo = document.getElementById("personaje-objetivo");

    if (contenedorObjetivo) {
        contenedorObjetivo.innerHTML = `
            <img src="${personajeElegido.imagen}" alt="${personajeElegido.nombre}">
            <p><strong>${personajeElegido.nombre}</strong></p>
            <p>${personajeElegido.pelicula}</p>
        `;  
    } 
}

document.addEventListener("DOMContentLoaded", seleccionarPersonajeObjetivo);