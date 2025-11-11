import { acortar, capitalizar } from "./utils.js";

export function mostrarResultados(resultados) {
      const lista = document.getElementById("resultsList");
      const estado = document.getElementById("estado");

      lista.innerHTML = ""

      if (resultados.length === 0) {
        estado.textContent = "no se encontraron resultados"
        return;
    }

    resultados.forEach(resultado => {
    const li = document.createElement("li");
    li.textContent = `${capitalizar(resultado.title)} — ${acortar(resultado.body, 1)}`

    lista.appendChild(li)

});
}

