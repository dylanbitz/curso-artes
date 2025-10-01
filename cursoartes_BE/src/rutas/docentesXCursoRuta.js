const express = require('express');
const router = express.Router();

var docenteXCurModelo = require('../modelos/docentesXCursoModelo');

module.exports = function () {
    //Para llamar el método de mostrar todos los registros de la tabla de paso
    router.get("/", function (req, res) {
        docenteXCurModelo.GetListarDoXCurT(function (error, data) {
            if (typeof data !== 'undefined' && data.length > 0)
            {
                res.status(200).json(data);
            } else {
                res.json(404, {
                    "msg": "registro no existe"
                });
            }
        });
    });

    //método get que llama registros filtrados por docente
    router.get("/docente/:idDocente", function (req, res) {


        var idDocente = req.params.idDocente;

        if (!isNaN(idDocente)) {

            docenteXCurModelo.GetMostrarDocente(idDocente, function (error, data) {
                if (typeof data !== 'undefined' && data.length > 0) {
                    res.status(200).json(data);
                } else {
                    res.json(404,
                        {
                            "msg": "registro no existe"
                        });
                }
            });
        } else {
            res.status(500).json({ "msg": "error" });
        }

    });

    //método que llama registros filtrados por curso
    router.get("/curso/:idCurso", function (req, res) {

        var idCurso = req.params.idCurso;

        if (!isNaN(idCurso)) {

            docenteXCurModelo.GetMostrarCurso(idCurso, function (error, data) {
                if (typeof data !== 'undefined' && data.length > 0) {
                    res.status(200).json(data);
                } else {
                    res.json(404,
                        {
                            "msg": "registro no existe"
                        });
                }
            });
        } else {
            res.status(500).json({ "msg": "error" });
        }

    });

    // Para llamar el método de crear un registro 
    router.post("/", function (req, res) {

        var doXcurData =
        {
            "IdDocentesCursos": null,
            "FechaInicio": req.body.FechaInicio,
            "FechaFin": req.body.FechaFin,
            "CargaHoraria": req.body.CargaHoraria,
            "IdEstadoCurso": req.body.IdEstadoCurso,
            "Docente": req.body.Docente,
            "curso": req.body.curso
        };

        docenteXCurModelo.PostInsertarDoXCur(doXcurData, function (error, data) {
            if (data && data.msg) {
                res.status(200).json(data);
            }
            else {
                res.status(500).send({
                    error: "uwu-owo:p"
                });

            }

        });


    });
    router.put("/", function (req, res) {

        var doXcurData =
        {
            "IdDocentesCursos": req.body.IdDocentesCursos,
            "FechaInicio": req.body.FechaInicio,
            "FechaFin": req.body.FechaFin,
            "CargaHoraria": req.body.CargaHoraria,
            "IdEstadoCurso": req.body.IdEstadoCurso,
            "Docente": req.body.Docente,
            "curso": req.body.curso
        };

        docenteXCurModelo.PutModificarDoXCur(doXcurData, function (error, data) {
            if (data && data.msg) {
                res.status(200).json(data);
            }
            else {
                res.status(500).send({
                    error: "uwu-owo :P"
                });

            }

        });

    });
    return router;
}