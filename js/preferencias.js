const selectorFavorita = document.getElementById("categoria-favorita");
const claveFavorita = "perfumeria.categoriaFavorita";

selectorFavorita.value = localStorage.getItem(claveFavorita) || "";

selectorFavorita.addEventListener("change", function () {
    const categoria = selectorFavorita.value;

    if (categoria === "") {
        localStorage.removeItem(claveFavorita);
    } else {
        localStorage.setItem(claveFavorita, categoria);
    }
});