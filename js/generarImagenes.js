function barajar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function pintarCuadricula() {
    const contenedor = document.getElementById("cuadricula");
    if (!contenedor) return; 
    contenedor.innerHTML = ""; 

    const personajesBarajados = barajar([...personajes]);

    personajesBarajados.forEach(personaje => {
        const img = document.createElement("img");
        img.src = personaje.imagen;
        img.alt = personaje.nombre;
        
        img.dataset.rutaOriginal = personaje.imagen;
        img.dataset.estado = "visible";

        img.addEventListener("click", function() {
            if (this.dataset.estado === "visible") {
                this.src = "imagenes/miyazaki.jpeg";
                this.dataset.estado = "descartado";
            } else {
                this.src = this.dataset.rutaOriginal;
                this.dataset.estado = "visible";
            }
        });

        contenedor.appendChild(img);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    pintarCuadricula();
});