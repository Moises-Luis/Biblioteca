/*
========================================================
IMPORTAR CONEXIÓN
========================================================
*/

const { conectarDB } = require('../config/db');


/*
========================================================
GUARDAR ESTUDIANTE
========================================================
*/

async function guardarEstudiante(nombre, carne, carrera) {

    /*
    Obtener pool conexión
    */

    const pool = await conectarDB();


    /*
    request()

    Se ejecuta DESDE EL POOL.
    */

    await pool.request()

        .input('nombre', nombre)

        .input('carne', carne)

        .input('carrera', carrera)

        .query(`
            INSERT INTO estudiantes(nombre, carne, carrera)
            VALUES(@nombre, @carne, @carrera)
        `);

}


/*
========================================================
OBTENER ESTUDIANTES
========================================================
*/

async function obtenerEstudiantes() {

    const pool = await conectarDB();

    const resultado = await pool.request()

        .query(`
            SELECT * FROM estudiantes
        `);

    return resultado.recordset;

}


/*
========================================================
EXPORTAR
========================================================
*/

module.exports = {
    guardarEstudiante,
    obtenerEstudiantes
};