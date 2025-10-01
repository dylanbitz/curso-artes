const express = require('express');
const router = express.Router();

var infoModelo = require('../modelos/informeModelo');

module.exports = function () {
    
    // Para llamar el método de crear un registro 
    router.post("/informe1", function (req, res) {

        var inf01Data =
        {
            "estado": req.body.estado,
            "idcurso": req.body.idcurso,
            "fecha1": req.body.fecha1,
            "fecha2": req.body.fecha2
        };

        infoModelo.PostInforme01(inf01Data, function (error, data) {
            if (data) {
                res.status(200).json(data);
            }
            else {
                res.status(500).send({
                    error: "uwu-owo:p"
                });

            }

        });


    });
    router.post("/informe2", function (req, res) {

        var inf02Data =
        {
            "alumno": req.body.alumno,
            "curso": req.body.curso,
            "fecha1": req.body.fecha1,
            "fecha2": req.body.fecha2
        };

        infoModelo.PostInforme02(inf02Data, function (error, data) {
            if (data) {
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