const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let estudiantes = [];

// Función para calcular el promedio y determinar aprobación
function calcularPromedioYEstado(notas) {
    if (notas.length === 0) return { promedio: 0, estado: 'Sin notas' };
    
    const suma = notas.reduce((total, nota) => total + nota, 0);
    const promedio = suma / notas.length;
    const estado = promedio >= 6 ? 'Aprobado' : 'Reprobado';
    
    return { promedio: promedio.toFixed(2), estado };
}

// Función para registrar un nuevo estudiante
function registrarEstudiante() {
    rl.question('Nombre del estudiante: ', (nombre) => {
        rl.question('Edad del estudiante: ', (edad) => {
            rl.question('Ingrese las notas separadas por comas (ej: 7,8,9): ', (notasInput) => {
                const notas = notasInput.split(',').map(nota => parseFloat(nota.trim()));
                
                const estudiante = {
                    nombre,
                    edad: parseInt(edad),
                    notas,
                    ...calcularPromedioYEstado(notas)
                };
                
                estudiantes.push(estudiante);
                console.log(`\n✅ Estudiante "${nombre}" registrado exitosamente.\n`);
                mostrarMenu();
            });
        });
    });
}

// Función para buscar estudiante por nombre
function buscarEstudiante() {
    rl.question('Ingrese el nombre a buscar: ', (nombreBuscar) => {
        const resultados = estudiantes.filter(est =>
            est.nombre.toLowerCase().includes(nombreBuscar.toLowerCase())
        );
        
        if (resultados.length === 0) {
            console.log('\n❌ No se encontraron estudiantes con ese nombre.\n');
        } else {
            console.log('\n=== RESULTADOS DE BÚSQUEDA ===');
            resultados.forEach(est => {
                console.log(`Nombre: ${est.nombre}`);
                console.log(`Edad: ${est.edad}`);
                console.log(`Notas: [${est.notas.join(', ')}]`);
                console.log(`Promedio: ${est.promedio}`);
                console.log(`Estado: ${est.estado}`);
                console.log('------------------------\n');
            });
        }
        mostrarMenu();
    });
}

// Función para mostrar listado general
function mostrarListadoGeneral() {
    if (estudiantes.length === 0) {
        console.log('\n📭 No hay estudiantes registrados.\n');
    } else {
        console.log('\n📋 === LISTADO GENERAL DE ESTUDIANTES ===');
        estudiantes.forEach((est, index) => {
            console.log(`\n${index + 1}. ${est.nombre}`);
            console.log(`   Edad: ${est.edad}`);
            console.log(`   Notas: [${est.notas.join(', ')}]`);
            console.log(`   Promedio: ${est.promedio}`);
            console.log(`   Estado: ${est.estado}`);
        });
        
        // Estadísticas generales
        const totalEstudiantes = estudiantes.length;
        const aprobados = estudiantes.filter(e => e.estado === 'Aprobado').length;
        const porcentajeAprobacion = (aprobados / totalEstudiantes * 100).toFixed(2);
        
        console.log('\n=== ESTADÍSTICAS ===');
        console.log(`Total estudiantes: ${totalEstudiantes}`);
        console.log(`Aprobados: ${aprobados}`);
        console.log(`Reprobados: ${totalEstudiantes - aprobados}`);
        console.log(`Porcentaje de aprobación: ${porcentajeAprobacion}%\n`);
    }
    mostrarMenu();
}

// Función para mostrar el menú principal
function mostrarMenu() {
    console.log('=== SISTEMA DE GESTIÓN DE ESTUDIANTES ===');
    console.log('1. Registrar nuevo estudiante');
    console.log('2. Buscar estudiante por nombre');
    console.log('3. Mostrar listado general');
    console.log('4. Salir');
    
    rl.question('\nSeleccione una opción: ', (opcion) => {
        switch(opcion) {
            case '1':
                registrarEstudiante();
                break;
            case '2':
                buscarEstudiante();
                break;
            case '3':
                mostrarListadoGeneral();
                break;
            case '4':
                console.log('\n👋 ¡Hasta luego!');
                rl.close();
                break;
            default:
                console.log('\n❌ Opción inválida. Intente de nuevo.\n');
                mostrarMenu();
        }
    });
}

// Iniciar el sistema
console.log('🎓 BIENVENIDO AL SISTEMA DE GESTIÓN DE ESTUDIANTES\n');
mostrarMenu();