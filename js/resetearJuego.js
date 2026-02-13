document.addEventListener("DOMContentLoaded", () => {
    const btnReset = document.getElementById("btn-reset");
    if (!btnReset) return;

    btnReset.addEventListener("click", () => {
        const confirmacion = confirm("Estas seguro?");
        if (confirmacion) {
            pintarCuadricula(); 
            seleccionarPersonajeObjetivo();
        }
    });
});