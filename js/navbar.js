function renderNavbar() {
    const contenedor = document.getElementById("navbar");

    if(!contenedor) { return;
    }

    const base = contenedor.dataset.base || "";

    const sesionActiva = sessionStorage.getItem("sesionIniciada") === "true";
    const rutaLogin = base + "paginas/login.html";

    let enlaceUsuario = `<a href="${rutaLogin}">Ingresar</a>`;

    if(sesionActiva) {
        enlaceUsuario = `<a href="${rutaLogin}" id="btn-logout">Cerrar sesión</a>`;
    }

    let enlaces = "";
    paginas.forEach(function (pagina) {
    let contenido = pagina.titulo;

    if (pagina.ruta === "paginas/carrito.html") {
        contenido += ' <span id="contador-carrito">(0)</span>';
    }

    enlaces += `<a href="${base}${pagina.ruta}">${contenido}</a>`;
    });

    const navbar = `
        <nav class="navbar">
            <div class="logo">
                <a href="${base}index.html">
                    <img src="${base}img/logo.png" alt="Logo Perfumeria">
                </a>
            </div>
            <div class="menu">
                ${enlaces}
            </div>
            <div class="menu-usuario">
                ${enlaceUsuario}
            </div>
        </nav>
    `;
    contenedor.innerHTML = navbar;
}

renderNavbar();