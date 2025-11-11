export function capitalizar(texto) {
    if (!texto) return alert("inserte una palabra");

    return texto.charAt(0).toUpperCase() + texto.slice(1)
}

export function acortar(texto, max) {
    if (texto <= max) return texto;

    return texto.slice(0, max) + "..."
}