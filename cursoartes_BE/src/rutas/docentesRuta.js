const express = require('express');
const router = express.Router();

var docenteModelo = require('../modelos/docentesModelo');

module.exports = function () {
    // Para llamar el método de mostrar todos los registros de la tabla alumnos
    router.get("/", function (req, res) {
        docenteModelo.GetListarDocentesT(function (error, data) {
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

    // Para llamar el método de mostrar un solo alumno a través de su llave única
    router.get("/:idDocente", function (req, res) {


        var idDocente = req.params.idDocente;

        if (!isNaN(idDocente)) {

            docenteModelo.GetMostrarIdDocente(idDocente, function (error, data) {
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

    // Para llamar el método de crear un alumno
    router.post("/", function (req, res) {

        var docenteData =
        {
            "IdDocente": null,
            "Nombre1": req.body.Nombre1,
            "Nombre2": req.body.Nombre2,
            "Apellido1": req.body.Apellido1,
            "Apellido2": req.body.Apellido2,
            "FechaNacimiento": req.body.FechaNacimiento,
            "NumDocumento": req.body.NumDocumento,
            "IdEspecialidad": req.body.IdEspecialidad,
            "IdTipoDocumento": req.body.IdTipoDocumento,
            "IdGenero": req.body.IdGenero,
            "IdTipoContrato": req.body.IdTipoContrato
        };

        docenteModelo.PostInsertarDocente(docenteData, function (error, data) {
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

        var docenteData =
        {
            "IdDocente": req.body.IdDocente,
            "Nombre1": req.body.Nombre1,
            "Nombre2": req.body.Nombre2,
            "Apellido1": req.body.Apellido1,
            "Apellido2": req.body.Apellido2,
            "FechaNacimiento": req.body.FechaNacimiento,
            "NumDocumento": req.body.NumDocumento,
            "IdEspecialidad": req.body.IdEspecialidad,
            "IdTipoDocumento": req.body.IdTipoDocumento,
            "IdGenero": req.body.IdGenero,
            "IdTipoContrato": req.body.IdTipoContrato
        };

        docenteModelo.PutModificarDocente(docenteData, function (error, data) {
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