const express = require('express');
const router = express.Router();

var contactoModelo = require('../modelos/contactosModelo');

module.exports = function () {
    // Para llamar el método de mostrar todos los registros de la tabla contactos
    router.get("/", function (req, res) {
        contactoModelo.GetListarContactosT(function (error, data) {
            if (typeof data !== 'undefined' && data.length > 0) {
                res.status(200).json(data);
            } else {
                res.json(404, {
                    "msg": "registro no existe"
                });
            }
        });
    });

    //Este tiene que llamar a todos los contactos de una persona
    router.get("/:idContacto", function (req, res) {


        var idContacto = req.params.idContacto;

        if (!isNaN(idContacto)) {

            contactoModelo.GetMostrarContactoDePer(idContacto, function (error, data) {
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

    // Para llamar el método de crear contacto
    router.post("/", function (req, res) {

        var contactoData =
        {
            "IdContacto": null,
            "DatoContacto": req.body.DatoContacto,
            "Vigente": req.body.Vigente,
            "IdContactoAlumnos": req.body.IdContactoAlumnos,
            "IdTipoContacto": req.body.IdTipoContacto
        };

        contactoModelo.PostInsertarContacto(contactoData, function (error, data) {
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

    //método para modificar un contacto
    router.put("/", function (req, res) {

        var contactoData =
        {
            "IdContacto": req.body.IdContacto,
            "DatoContacto": req.body.DatoContacto,
            "Vigente": req.body.Vigente,
            "IdContactoAlumnos": req.body.IdContactoAlumnos,
            "IdTipoContacto": req.body.IdTipoContacto
        };

        contactoModelo.PutModificarContacto(contactoData, function (error, data) {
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