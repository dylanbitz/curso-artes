const express = require('express');
const router = express.Router();
 
var alumnoModelo = require('../modelos/alumnosModelo');
 
module.exports = function()
{
    // Para llamar el método de mostrar todos los registros de la tabla alumnos
    router.get("/", function (req, res) {
        alumnoModelo.GetListarAlumnosT(function (error, data) {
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
    router.get("/:id_alum", function (req, res) {

        var id_alum = req.params.id_alum;
        if (!isNaN(id_alum)) {

            alumnoModelo.GetMostrarIdAlumnos(id_alum, function (error, data) {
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

        var alumno_data =
        {
            "IdAlumnos": null,
            "IdTipoDocumento": req.body.IdTipoDocumento,
            "NumDocumento": req.body.NumDocumento,
            "Nombre1": req.body.Nombre1,
            "Nombre2": req.body.Nombre2,
            "Apellido1": req.body.Apellido1,
            "Apellido2": req.body.Apellido2,
            "FechaNacimiento": req.body.FechaNacimiento,
            "IdGenero": req.body.IdGenero,
            "IdNacionalidad": req.body.IdNacionalidad,
            "IdDiscapacidad": req.body.IdDiscapacidad
        };

        alumnoModelo.PostInsertarAlumno(alumno_data, function (error, data) {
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

        var alumno_data =
        {
            "IdAlumnos": req.body.IdAlumnos,
            "IdTipoDocumento": req.body.IdTipoDocumento,
            "NumDocumento": req.body.NumDocumento,
            "Nombre1": req.body.Nombre1,
            "Nombre2": req.body.Nombre2,
            "Apellido1": req.body.Apellido1,
            "Apellido2": req.body.Apellido2,
            "FechaNacimiento": req.body.FechaNacimiento,
            "IdGenero": req.body.IdGenero,
            "IdNacionalidad": req.body.IdNacionalidad,
            "IdDiscapacidad": req.body.IdDiscapacidad
        };

        alumnoModelo.PutModificarAlumno(alumno_data, function (error, data) {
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