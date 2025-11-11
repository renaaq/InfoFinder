import { loadPosts } from "./api.js";
import { mostrarResultados } from "./render.js";
import { capitalizar } from "./utils.js";
import { acortar } from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("inputBusqueda");
    const submitBtn = document.getElementById("buscar");

    submitBtn.addEventListener("click", async () => {
        const value = input.value.trim()

        if (!value) {
            alert("escribi algo para buscar")
            return;
        } else {
            try {
                document.getElementById("estado").textContent = "⏳ Cargando publicaciones...";

                const posts = await loadPosts();

                const resultados = posts.filter(p => p.body.toLowerCase().includes(value) ||
                    p.title.toLowerCase().includes(value)
                );
                document.getElementById("estado").textContent = "";

                mostrarResultados(resultados)
            }
            catch (error) {
                document.getElementById("estado").textContent = "❌ Error al cargar los datos.";
                console.error(error)
            }
        }
    })
})

console.log(capitalizar("renato lopez"))