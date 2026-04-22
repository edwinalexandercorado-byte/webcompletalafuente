// Año automatico en el footer
var año = new Date().getFullYear();
var textoFooter = document.querySelector("footer p");
if (textoFooter) {
    textoFooter.textContent = "© " + año + " Ferretería La Fuente - Todos los derechos reservados";
}
 
// Marcar el enlace activo en la navegacion
var enlaces = document.querySelectorAll("nav a");
var paginaActual = window.location.pathname.split("/").pop();
for (var i = 0; i < enlaces.length; i++) {
    var href = enlaces[i].getAttribute("href");
    if (href === paginaActual) {
        enlaces[i].classList.add("activo");
    }
}
 
// Boton para volver arriba
var btnTop = document.getElementById("btnTop");
 
window.onscroll = function() {
    if (window.scrollY > 200) {
        btnTop.style.display = "block";
    } else {
        btnTop.style.display = "none";
    }
};
 
btnTop.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
};
 