const express = require('express');
const router = express.Router();

var asistenciaModelo = require('../modelos/asistenciasModelo');

module.exports = function () {
    // Para llamar el método de mostrar todos los registros de la tabla alumnos
    router.get("/", function (req, res) {
        asistenciaModelo.GetListarAsistenciasT(function (error, data) {
            if (typeof data !== 'undefined' && data.length > 0) //si la data es diferente o indefinida o la longitud de la data es un vector mayor que 0 quiere decir que si hay datos
            {
                res.status(200).json(data);
            } else {
                res.json(404, {
                    "msg": "registro no existe"
                });
            }
        });
    });

    router.get("/:IdAsistencia", function (req, res) {

        var IdAsistencia = req.params.IdAsistencia;

        if (!isNaN(IdAsistencia)) {

            asistenciaModelo.GetMostrarIdAsistencia(IdAsistencia, function (error, data) {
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

    // Para llamar el método de mostrar un solo alumno a través de su llave única
    router.post("/AsistenciaXcurso", function (req, res) {


        var dataAsis = {
            "idcurso": req.body.idcurso
        };

        asistenciaModelo.PostMostrarAsistenciasUnCurso(dataAsis, function (error, data) {
            if (typeof data !== 'undefined' && data.length > 0) {
                res.status(200).json(data);
            } else {
                res.json(404,
                    {
                        "msg": "registro no existe"
                    });
            }
        });

    });

    // Para llamar el método de crear un alumno
    router.post("/", function (req, res) {

        var asisData =
        {
            "IdAsistencias": null,
            "FechaAsistencia": req.body.FechaAsistencia,
            "HoraInicio": req.body.HoraInicio,
            "HoraFin": req.body.HoraFin,
            "Observaciones": req.body.Observaciones,
            "IdAsistenciaAlumnos": req.body.IdAsistenciaAlumnos,
            "IdEstadoAsistencia": req.body.IdEstadoAsistencia,
            "AsistenciaDelCurso": req.body.AsistenciaDelCurso
        };

        asistenciaModelo.PostInsertarAsistencia(asisData, function (error, data) {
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

        var asisData =
        {
            "IdAsistencias": req.body.IdAsistencias,
            "FechaAsistencia": req.body.FechaAsistencia,
            "HoraInicio": req.body.HoraInicio,
            "HoraFin": req.body.HoraFin,
            "Observaciones": req.body.Observaciones,
            "IdAsistenciaAlumnos": req.body.IdAsistenciaAlumnos,
            "IdEstadoAsistencia": req.body.IdEstadoAsistencia,
            "AsistenciaDelCurso": req.body.AsistenciaDelCurso
        };

        asistenciaModelo.PutModificarAsistencia(asisData, function (error, data) {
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