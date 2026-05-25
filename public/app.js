/*
========================================================
OBTENER ELEMENTOS HTML
========================================================
*/

const formulario = document.getElementById('formulario');

const lista = document.getElementById('lista');


/*
========================================================
EVENTO SUBMIT
========================================================

submit:
Se ejecuta al enviar formulario.
*/

formulario.addEventListener('submit', async (e) => {

    /*
    preventDefault()

    Evita que la página se recargue.
    */

    e.preventDefault();


    /*
    Obtener valores inputs
    */

    const nombre = document.getElementById('nombre').value;

    const carne = document.getElementById('carne').value;

    const carrera = document.getElementById('carrera').value;


    /*
    fetch()

    Realiza petición HTTP al backend.
    */

    await fetch('/estudiantes', {

        /*
        POST:
        enviar información
        */

        method: 'POST',

        headers: {

            /*
            application/json

            Indica que enviamos JSON.
            */

            'Content-Type': 'application/json'
        },

        /*
        body:
        información enviada.
        */

        body: JSON.stringify({
            nombre,
            carne,
            carrera
        })

    });


    /*
    Limpiar formulario
    */

    formulario.reset();


    /*
    Recargar lista
    */

    cargarEstudiantes();

});


/*
========================================================
FUNCIÓN CARGAR ESTUDIANTES
========================================================
*/

async function cargarEstudiantes() {

    /*
    GET estudiantes
    */

    const respuesta = await fetch('/estudiantes');

    /*
    Convertir respuesta JSON
    */

    const estudiantes = await respuesta.json();


    /*
    Limpiar lista
    */

    lista.innerHTML = '';


    /*
    Recorrer estudiantes
    */

    estudiantes.forEach(estudiante => {

        /*
        Crear elemento HTML
        */

        const li = document.createElement('li');

        li.textContent =
            `${estudiante.nombre} - ${estudiante.carrera}`;

        lista.appendChild(li);

    });

}


/*
========================================================
CARGAR AL INICIAR
========================================================
*/

cargarEstudiantes();