document.addEventListener("DOMContentLoaded", () => {
   
    const usuario = "iondieguez06-create"; 
    const urlApi = `https://api.github.com/users/${usuario}`;

    const contenedorFirma = document.getElementById("footer-github");

    if (!contenedorFirma) return;

    fetch(urlApi)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("No se pudo encontrar el usuario en GitHub");
            }
            return respuesta.json();
        })
        .then(datos => {
            contenedorFirma.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; gap: 20px; padding: 10px;">
                    <a href="${datos.html_url}" target="_blank" title="Ir al perfil de GitHub">
                        <img src="${datos.avatar_url}" alt="Foto de perfil" style="width: 60px; height: 60px; border-radius: 50%; border: 2px solid #333;">
                    </a>
                    <div style="text-align: left;">
                        <h3 style="margin: 0;">Desarrollado por: <a href="${datos.html_url}" target="_blank">${datos.login}</a></h3>
                        <p style="margin: 5px 0 0 0;">Repositorios Públicos: <strong>${datos.public_repos}</strong></p>
                    </div>
                </div>
            `;
        })
        .catch(error => {
            console.error("Error API:", error);
            contenedorFirma.innerHTML = `<p style="color: red;">Error al cargar datos de GitHub. Revisa tu usuario en apiGithub.js</p>`;
        });
});