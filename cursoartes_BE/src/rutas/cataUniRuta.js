const express = require('express');
const router = express.Router();

var cataUniModelo = require('../modelos/catalogoUniversalModelo');

module.exports = function () {

    console.log('Está corriendo la Ruta')
    // Para llamar el método de mostrar todos los registros del Catalogo Universal
    router.get("/", function (req, res) {
        cataUniModelo.GetListarCatalogoUT(function (error, data) {
            if (typeof data !== 'undefined' && data.length > 0) {
                res.status(200).json(data);
            } else {
                res.json(404, {
                    "msg": "registro no existe"
                });
            }
        });
    });
    //Para llamar a todos los registros ordenados según el tipo de catálogo
    router.get("/:tipocat", function (req, res) {

        var tipocat = req.params.tipocat;
        if (!isNaN(tipocat)) {

            cataUniModelo.GetTipoCatalogoU(tipocat, function (error, data) {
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

    //Muestra todos un solo registro
    router.get("/IdRegistro/:IdCatalogo", function (req, res) {

        var IdCatalogo = req.params.IdCatalogo;
        if (!isNaN(IdCatalogo)) {

            cataUniModelo.GetMostrarIdCatalogoU(IdCatalogo, function (error, data) {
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

    //metodo para crear un tipo-catalogo
    router.post("/", function (req, res) {

        var CataUniData =
        {
            "IdCatalogo": null,
            "Denominacion": req.body.Denominacion,
            "TipoCatalogo": req.body.TipoCatalogo
        };

        cataUniModelo.PostInsertarCatalogoU(CataUniData, function (error, data) {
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

    //metodo para modificar un tipo de catalogo
    router.put("/", function (req, res) {

        var CataUniData =
        {
            "IdCatalogo": req.body.IdCatalogo,
            "Denominacion": req.body.Denominacion,
            "TipoCatalogo": req.body.TipoCatalogo
        };

        cataUniModelo.PutModificarCatalogoU(CataUniData, function (error, data) {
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