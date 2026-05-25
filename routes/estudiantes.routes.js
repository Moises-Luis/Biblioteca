const express = require('express');

const router = express.Router();

const controller = require('../controllers/estudiantes.controller');

router.post('/', controller.crearEstudiante);
router.get('/', controller.listarEstudiantes);

module.exports = router;
