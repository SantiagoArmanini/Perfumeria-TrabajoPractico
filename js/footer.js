function renderFooter() {
    const footer = document.getElementById("footer");
    if (!footer) return;

    const base = footer.dataset.base;
    let enlaces = "";

    paginas.forEach(function (pagina) {
        enlaces += `<li><a href="${base}${pagina.ruta}">${pagina.titulo}</a></li>`;
    });

    footer.innerHTML = `
        <div class="footer-contenedor">
            <div class="footer-columna">
                <h2>Perfumería</h2>
                <p>Tu fragancia, tu estilo.</p>
                <p>Envíos a todo el país</p>
            </div>

            <nav class="footer-columna" aria-label="Navegación del pie de página">
                <h2>Navegación</h2>
                <ul>${enlaces}</ul>
            </nav>

            <div class="footer-columna">
                <h2>Información</h2>
                <p>Envíos a todo el país</p>
                <p>Medios de pago</p>
                <p>Atención al cliente</p>
            </div>
        </div>

        <div class="footer-inferior">
            <p>© 2026 Perfumería - Trabajo práctico desarrollo web</p>
            <p>Santiago Armanini</p>
        </div>
    `;
}

renderFooter();