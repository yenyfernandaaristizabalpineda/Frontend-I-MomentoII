const USUARIO = "Angus";
const CONTRASENA = "2119";

let intentos = 0;


const usuarioInput = document.getElementById("usuario");
const contrasenaInput = document.getElementById("contrasena");
const boton = document.getElementById("btnIngresar");
const resultado = document.getElementById("resultado");


function validarAcceso(usuario, contrasena) {

    if (usuario === USUARIO && contrasena === CONTRASENA) {
        resultado.textContent = "¡Bienvenido!";
        console.log("Bienvenido");
        intentos = 3;
    } else {
        intentos++;
        if (intentos < 3) {
            resultado.textContent = `Información incorrecta, intento ${intentos} de 3`;
        } else {
            resultado.textContent = "Usuario bloqueado";
            console.log("Usuario bloqueado");
        }
    }
}


    boton.addEventListener("click", function () {
        if (intentos < 3) {
            const usuario = usuarioInput.value;
            const contrasena = contrasenaInput.value;
        validarAcceso(usuario, contrasena);
    }
});
