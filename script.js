// Variable que guarda lo que el usuario va escribiendo
let expresion = "";

// Función que agrega un número u operador a la expresión
function agregarCaracter(caracter) {
  expresion += caracter;
  document.getElementById("resultado").textContent = expresion;
}

// Función que limpia todo (botón C)
function limpiar() {
  expresion = "";
  document.getElementById("resultado").textContent = "0";
}

// Función que borra el último caracter (botón ⌫)
function borrarUltimo() {
  expresion = expresion.slice(0, -1);

  if (expresion === "") {
    document.getElementById("resultado").textContent = "0";
  } else {
    document.getElementById("resultado").textContent = expresion;
  }
}

// Función que calcula el resultado (botón =)
function calcular() {
  if (expresion === "") return;

  try {
    let resultado = eval(expresion);
    document.getElementById("resultado").textContent = resultado;
    expresion = String(resultado);
  } catch (error) {
    document.getElementById("resultado").textContent = "Error";
    expresion = "";
  }
}