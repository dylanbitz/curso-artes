const express = require('express');
const router = express.Router();

var cursoModelo = require('../modelos/cursosModelo');

module.exports = function () {

    router.get("/", function (req, res) {
        cursoModelo.GetListarCursoT(function (error, data) {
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

    router.get("/:idCurso", function (req, res) {


        var idCurso = req.params.idCurso;

        if (!isNaN(idCurso)) {

            cursoModelo.GetMostrarIdCurso(idCurso, function (error, data) {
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

    router.get("/AreaDelCurso/:areaCurso", function (req, res) {

        var areaCurso = req.params.areaCurso;

        if (!isNaN(areaCurso)) {

            cursoModelo.GetMostrarAreaCurso(areaCurso, function (error, data) {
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

    router.get("/TipoDeNivel/:tipoNivel", function (req, res) {

        var tipoNivel = req.params.tipoNivel;

        if (!isNaN(tipoNivel)) {

            cursoModelo.GetMostrarTipoNivel(tipoNivel, function (error, data) {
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

    router.post("/", function (req, res) {

        var cursoData =
        {
            "IdCursos": null,
            "NombreCurso": req.body.NombreCurso,
            "Descripcion": req.body.Descripcion,
            "Precio": req.body.Precio,
            "NumerosCupo": req.body.NumerosCupo,
            "IdTipoModalidad": req.body.IdTipoModalidad,
            "IdAreaCurso": req.body.IdAreaCurso,
            "IdTipoNivel": req.body.IdTipoNivel
        };

        cursoModelo.PostInsertarCurso(cursoData, function (error, data) {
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

        var cursoData =
        {
            "IdCursos": req.body.IdCursos,
            "NombreCurso": req.body.NombreCurso,
            "Descripcion": req.body.Descripcion,
            "Precio": req.body.Precio,
            "NumerosCupo": req.body.NumerosCupo,
            "IdTipoModalidad": req.body.IdTipoModalidad,
            "IdAreaCurso": req.body.IdAreaCurso,
            "IdTipoNivel": req.body.IdTipoNivel
        };

        cursoModelo.PutModificarCurso(cursoData, function (error, data) {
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