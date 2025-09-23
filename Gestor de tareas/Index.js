
import { validarEntrada } from './validacion.js';
import { agregarTarea, mostrarTareas, buscarTarea, modificarTarea, eliminarTarea } from './funciones.js';


function main() {
    let continuar = true;
    while (continuar) {
        console.log("\n~~~~Gestor de Tareas~~~~");
        console.log("1. Agregar tarea");
        console.log("2. Mostrar tareas");
        console.log("3. Buscar tarea por titulo");
        console.log("4. Modificar tarea");
        console.log("5. Eliminar tarea");
        console.log("6. Salir");
        const opcion = validarEntrada("♦Seleccione una opcion: ");
        switch (opcion) {
            case "1":
            agregarTarea();
            break;
            case "2":
            mostrarTareas();
            break;
            case "3":
            buscarTarea();
            break;
            case "4":
            modificarTarea();
            break;
            case "5":
            eliminarTarea();
            break;
            case "6":
            continuar = false;
            console.log("~~~~Gracias por usar el gestor de tareas~~~~");
            break;
            default:
            console.log("~~~~Ingrese un valor Valido~~~~");
            break;
        }
    }
}

main();