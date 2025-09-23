const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function obtenerOperacion(numero1) {
  rl.question("Ingresa la operación (+, -, *, /): ", function(operacion) {
    if (operacion === "+" || operacion === "-" || operacion === "*" || operacion === "/") {
        obtenerNumero2(numero1, operacion);
    } else {
        console.log("Error: Operación no válida. Inténtalo de nuevo.");
        obtenerOperacion(numero1); 
    }
    });
}

function obtenerNumero2(numero1, operacion) {
    rl.question("Ingresa el segundo número: ", function(numero2Str) {
    const numero2 = Number(numero2Str);
    if (!isNaN(numero2)) {
        calcular(Number(numero1), operacion, numero2);
    } else {
        console.log("Error: El segundo valor no es un número. Inténtalo de nuevo.");
        obtenerNumero2(numero1, operacion); 
    }
    });
}

function calcular(numero1, operacion, numero2) {
    let resultado;

    if (operacion === "+") {
    resultado = numero1 + numero2;
    } else if (operacion === "-") {
    resultado = numero1 - numero2;
    } else if (operacion === "*") {
    resultado = numero1 * numero2;
    } else if (operacion === "/") {
    if (numero2 !== 0) {
        resultado = numero1 / numero2;
    } else {
        resultado = "Error: No se puede dividir por cero.";
    }
    }

    console.log("El resultado es: " + resultado);
    preguntarOtraOperacion();
}

function preguntarOtraOperacion() {
    rl.question("¿Quieres realizar otra operación? (s/n): ", function(respuesta) {
    const respuestaNormalizada = respuesta.toLowerCase();
    if (respuestaNormalizada === "s") {
        iniciarCalculadora(); 
    } else if (respuestaNormalizada === "n") {
        console.log("Gracias por usar la calculadora.");
        rl.close();
    } else {
        console.log("Respuesta no válida. Por favor, ingresa 's' o 'n'.");
        preguntarOtraOperacion(); 
    }
    });
}

function iniciarCalculadora() {
    rl.question("Ingresa el primer número: ", function(numero1Str) {
    const numero1 = Number(numero1Str);
    if (!isNaN(numero1)) {
        obtenerOperacion(numero1);
    } else {
        console.log("Error: El primer valor no es un número. Inténtalo de nuevo.");
        iniciarCalculadora(); 
    }
    });
}

iniciarCalculadora();