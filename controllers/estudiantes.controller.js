const modelo = require('../models/estudiantes.model');
async function crearEstudiante(req,res){
    const {nombre, carne, carrera} = req.body;
    await modelo.guardarEstudiante(
        nombre,
        carne,
        carrera
    );
    res.json({
        mensaje: 'Estudiante guardado correctamente'
    });
}

async function listarEstudiantes(req, res){
    const estudiantes = await modelo.obtenerEstudiantes();
    res.json(estudiantes);
}

module.exports = {
    crearEstudiante,
    listarEstudiantes
};