import { validarEntrada, validarFecha } from './validacion.js';


const tareas = [];

export function agregarTarea() {
    console.log("\n~~~~Agregar Nueva Tarea~~~~");
    const titulo = validarEntrada("♦Ingrese el titulo de la tarea: ");
    const descripcion = validarEntrada("♦Ingrese la descripcion: ");
    const estado = validarEntrada("♦Ingrese el estado:");
    const vencimiento = validarFecha("♦Ingrese la fecha de vencimiento (dd-mm-yyyy): ");
    const dificultad = validarEntrada("♦Ingrese la dificultad : ");

    const nuevaTarea = [
        titulo,
        descripcion,
        estado,
        new Date(), // Fecha de creacion
        new Date(), // Ultima edicion
        new Date(vencimiento),
        Number(dificultad)
    ];

    tareas.push(nuevaTarea);
    console.log("~~~~La tarea ha sido agregada~~~~");
}

export function mostrarTareas() {
    if (tareas.length === 0) {
        console.log("\n~~~~No hay tareas disponibles para mostrar~~~~");
        return;
    }

    console.log("\n~~~~Lista de Tareas~~~~");
    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];
        console.log(`
        ID: ${i + 1}
        Titulo: ${tarea[0]}
        Descripcion: ${tarea[1]}
        Estado: ${tarea[2]}
        Creacion: ${tarea[3].toLocaleDateString()}
        Ultima Edicion: ${tarea[4].toLocaleDateString()}
        Vencimiento: ${tarea[5].toLocaleDateString()}
        Dificultad: ${tarea[6]}
        `);
    }
}

export function buscarTarea() {
    const tituloBuscado = validarEntrada("\n♦Ingrese el titulo de la tarea a buscar ");
    let tareaEncontrada = null;
    let indiceEncontrado = -1;

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i][0].toLowerCase() === tituloBuscado.toLowerCase()) {
        tareaEncontrada = tareas[i];
        indiceEncontrado = i;
        break;
        }
    }

    if (tareaEncontrada) {
        console.log("~~~~Su tarea es~~~~");
        console.log(`
        Titulo: ${tareaEncontrada[0]}
        Descripcion: ${tareaEncontrada[1]}
        Estado: ${tareaEncontrada[2]}
        Creacion: ${tareaEncontrada[3].toLocaleDateString()}
        ultima Edicion: ${tareaEncontrada[4].toLocaleDateString()}
        Vencimiento: ${tareaEncontrada[5].toLocaleDateString()}
        Dificultad: ${tareaEncontrada[6]}
        `);
    } else {
    console.log("~~~~No existen tareas con ese titulo~~~~");
    }
}

export function modificarTarea() {
    const tituloBuscado = validarEntrada("\n♦Ingrese el titulo de la tarea a modificar");
    let tareaEncontrada = null;
    let indiceEncontrado = -1;

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i][0].toLowerCase() === tituloBuscado.toLowerCase()) {
        tareaEncontrada = tareas[i];
        indiceEncontrado = i;
        break;
        }
    }

    if (!tareaEncontrada) {
        console.log("~~~~No existen tareas con ese titulo~~~~");
        return;
    }

    console.log("~~~~¿Que desea modificar?~~~~");
    console.log("1. Titulo");
    console.log("2. Descripcion");
    console.log("3. Estado");
    console.log("4. Vencimiento");
    console.log("5. Dificultad");

    const opcion = validarEntrada("~~~~Seleccione una opcion~~~~ ");

    switch (opcion) {
        case "1":
        tareas[indiceEncontrado][0] = validarEntrada("♦Ingrese el nuevo titulo: ");
        break;
        case "2":
        tareas[indiceEncontrado][1] = validarEntrada("♦Ingrese la nueva descripcion: ");
        break;
        case "3":
        tareas[indiceEncontrado][2] = validarEntrada("♦Ingrese el nuevo estado: ");
        break;
        case "4":
        tareas[indiceEncontrado][5] = new Date(validarEntrada("♦Ingrese la nueva fecha de vencimiento: "));
        break;
        case "5":
        tareas[indiceEncontrado][6] = Number(validarEntrada("♦Ingrese la nueva dificultad: "));
        break;
        default:
        console.log("♦Ingrese una opcion valida");
        return;
    }

    tareas[indiceEncontrado][4] = new Date();
    console.log("~~~~La tarea ha sido modificada~~~~");
}

export function eliminarTarea() {
    const tituloBuscado = validarEntrada("\n♦Ingrese el titulo de la tarea a eliminar: ");
    let indiceEncontrado = -1;

    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i][0].toLowerCase() === tituloBuscado.toLowerCase()) {
        indiceEncontrado = i;
        break;
        }
    }

    if (indiceEncontrado !== -1) {
        tareas.splice(indiceEncontrado, 1);
        console.log("~~~~Tarea eliminada~~~~");
    } else {
        console.log("~~~~Tarea no encontrada~~~~");
    }
}