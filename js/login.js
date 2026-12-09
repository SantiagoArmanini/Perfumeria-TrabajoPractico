const formularioLogin = document.querySelector("#form-login");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function (e) {
        e.preventDefault();

        const correo = formularioLogin.querySelector("#email").value.trim().toLowerCase();
        const clave = formularioLogin.querySelector("#password").value;
        const mensaje = formularioLogin.querySelector("#mensaje-login");

        const correoDemo = "demo@perfumeria.test";
        const claveDemo = "Perfume123";

        if (correo !== correoDemo || clave !== claveDemo) {
            mensaje.textContent = "El correo o la contraseña son incorrectos.";
            return;
        }
        mensaje.textContent = "";
        
        const usuario = {email: correo};
        const usuarioComoTexto = JSON.stringify(usuario);

        sessionStorage.setItem("usuarioLogueado", usuarioComoTexto);
        sessionStorage.setItem("sesionIniciada", "true");
        sessionStorage.removeItem("carrito");

        window.location.href = "../index.html";
    });
}

const botonLogout = document.querySelector("#btn-logout");

if (botonLogout) {
    botonLogout.addEventListener("click", function (e) {
        e.preventDefault();

        sessionStorage.removeItem("usuarioLogueado");
        sessionStorage.removeItem("sesionIniciada");
        sessionStorage.removeItem("carrito");

        window.location.href = botonLogout.getAttribute("href");
    });
}