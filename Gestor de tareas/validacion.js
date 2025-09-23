import readline from 'readline-sync';


function validarEntrada(pregunta) {
    let entrada = '';
    while (entrada.trim() === '') {
        entrada = readline.question(pregunta);
        if (entrada.trim() === '') {
            console.log("~~~~Por favor ingrese un valor valido~~~~");
        }
    }
    return entrada;
}

function validarFecha(pregunta) {
    let entradaFecha = '';
    let fechaEsValida = false;
    while (!fechaEsValida) {
        entradaFecha = validarEntrada(pregunta);
        const partes = entradaFecha.split('-');
        if (partes.length !== 3) {
            console.log("~~~~Ingrese la fecha en el formato dd-mm-yyyy~~~~");
            continue;
        }
        const dia = Number(partes[0]);
        const mes = Number(partes[1]);
        const anio = Number(partes[2]);
        if (isNaN(dia) || isNaN(mes) || isNaN(anio)) {
        console.log("~~~~Ingrese un numero valido para dia, mes y año~~~~");
        continue;
        }
        if (partes[0].length !== 2 || partes[1].length !== 2 || partes[2].length !== 4) {
            console.log("~~~~Ingrese un numero valido para dia, mes y año~~~~");
            continue;
        }
        if (mes < 1 || mes > 12) {
            console.log("~~~~Ingrese un numero valido para mes~~~~");
            continue;
        }
        if (dia < 1 || dia > 31) {
            console.log("~~~~Ingrese un numero valido para dia~~~~");
            continue;
        }
        if (anio < 1900 || anio > 2025) {
            console.log("~~~~Ingrese un numero valido para año~~~~");
            continue;
        }
        const fecha = new Date(anio, mes - 1, dia);
        if (fecha.getFullYear() !== anio || fecha.getMonth() !== (mes - 1) || fecha.getDate() !== dia) {
        console.log("~~~~Ingrese una fecha valida en el formato dd-mm-yyyy~~~~");
        continue;
        }
        fechaEsValida = true;
    }
    return entradaFecha;
}

export { validarEntrada, validarFecha };