// LOADER
window.onload = function() {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
        document.getElementById("contenido").style.display = "block";
    }, 1500);
};

// IR A OPCIONES
function mostrarRegistro() {
    document.getElementById("login").style.display = "none";
    document.getElementById("tipoRegistro").style.display = "block";
}

// FORMULARIO
function mostrarFormulario() {
    document.getElementById("tipoRegistro").style.display = "none";
    document.getElementById("formulario").style.display = "block";
}

// REGISTRO
function volverLogin() {
    alert("Registro exitoso 🎓");
    document.getElementById("formulario").style.display = "none";
    document.getElementById("login").style.display = "block";
}

// INVITADO
function ingresarInvitado() {
    document.getElementById("contenido").innerHTML = `
        <h1 style="color:white;">Bienvenido Invitado 👤</h1>
        <p style="color:white;">Acceso limitado al sistema</p>
        <button onclick="location.reload()">Cerrar sesión</button>
    `;
}