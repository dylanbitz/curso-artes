const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const docentesRuta = require('../rutas/docentesRuta');

var docenteModelo = {}; //para poder exportar la clase 

docenteModelo.GetListarDocentesT = function (callback) {
    if (connection)
    {
        var sql = "SELECT " +
        "docente.IdDocente, " +
        "CONCAT(docente.`Nombre1`, ' ', " +
            "IF(docente.`Nombre2` IS NOT NULL AND docente.`Nombre2` != '', CONCAT(docente.`Nombre2`, ' '), ''), " +
                "docente.`Apellido1`, ' ', " +
            "IF(docente.`Apellido2` IS NOT NULL AND docente.`Apellido2` != '', docente.`Apellido2`, '')) AS `Nombre Completo`, " +
        "docente.FechaNacimiento, " +
        "docente.NumDocumento, " +
        "esp.Denominacion AS Especialidad, " +
        "doc.Denominacion AS `Tipo de Documento`, " +
        "gen.Denominacion AS Genero, " +
        "cont.Denominacion AS Contrato " +
    "FROM `tb_docentes` AS docente " +
        "INNER JOIN `tb_catalogo_universal` AS `esp` ON docente.IdEspecialidad = `esp`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `doc` ON  docente.IdTipoDocumento = `doc`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `gen` ON  docente.IdGenero = `gen`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `cont` ON  docente.IdTipoContrato = `cont`.`IdCatalogo`;";

        connection.query(sql, function (error, rows)
        {

            if (error) {
                throw error;
            }
            else {
                //debuelve las filas como un Json
                callback(null, rows);
                //convierte las filas Json a una cadena de texto para Angular
                //callback(null, JSON.stringify(rows));
            }
        });
    }
}

docenteModelo.GetMostrarIdDocente = function (idDocente, callback) {
    if (connection)
    {
        var sql = "SELECT " +
        "docente.IdDocente, " +
        "CONCAT(docente.`Nombre1`, ' ', " +
            "IF(docente.`Nombre2` IS NOT NULL AND docente.`Nombre2` != '', CONCAT(docente.`Nombre2`, ' '), ''), " +
                "docente.`Apellido1`, ' ', " +
            "IF(docente.`Apellido2` IS NOT NULL AND docente.`Apellido2` != '', docente.`Apellido2`, '')) AS `Nombre Completo`, " +
        "docente.FechaNacimiento, " +
        "docente.NumDocumento, " +
        "esp.Denominacion AS Especialidad, " +
        "doc.Denominacion AS `Tipo de Documento`, " +
        "gen.Denominacion AS Genero, " +
        "cont.Denominacion AS Contrato " +
    "FROM `tb_docentes` AS docente " +
        "INNER JOIN `tb_catalogo_universal` AS `esp` ON docente.IdEspecialidad = `esp`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `doc` ON  docente.IdTipoDocumento = `doc`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `gen` ON  docente.IdGenero = `gen`.`IdCatalogo` " +
        "INNER JOIN `tb_catalogo_universal` AS `cont` ON  docente.IdTipoContrato = `cont`.`IdCatalogo` " +
        "WHERE `IdDocente` = " + connection.escape(idDocente) + " ;";

        connection.query(sql, function (error, rows)
        {

            if (error) {
                throw error;
            }
            else {
                //debuelve las filas como un Json
                callback(null, rows);
                //convierte las filas Json a una cadena de texto para Angular
                //callback(null, JSON.stringify(rows));
            }
        });
    }
}

docenteModelo.PostInsertarDocente = function (docenteData, callback) {
    if (connection)
    {
        var sql = "INSERT INTO `tb_docentes` SET ?";

        connection.query(sql, docenteData, function (error, result)
        {

            if (error) {
                throw error;
            }
            else {
                //debuelve las filas como un Json
                callback(null, { "msg": "Registro insertado" });
                //convierte las filas Json a una cadena de texto para Angular
                //callback(null, JSON.stringify(rows));
            }
        });
    }
}

docenteModelo.PutModificarDocente = function (docenteData, callback) {
    if (connection) 
    {
        var sql = "UPDATE `tb_docentes` SET `Nombre1` = " + connection.escape(docenteData.Nombre1) +
            ", `Nombre2` = " + connection.escape(docenteData.Nombre2) +
            ", `Apellido1` = " + connection.escape(docenteData.Apellido1) +
            ", `Apellido2` = " + connection.escape(docenteData.Apellido2) +
            ", `FechaNacimiento` = " + connection.escape(docenteData.FechaNacimiento) +
            ", `NumDocumento` = " + connection.escape(docenteData.NumDocumento) +
            ", `IdEspecialidad` = " + connection.escape(docenteData.IdEspecialidad) +
            ", `IdTipoDocumento` = " + connection.escape(docenteData.IdTipoDocumento) +
            ", `IdGenero` = " + connection.escape(docenteData.IdGenero) +
            ", `IdTipoContrato` = " + connection.escape(docenteData.IdTipoContrato) +
            " WHERE `tb_docentes`.`IdDocente` = " + connection.escape(docenteData.IdDocente);


        connection.query(sql, function (error, result)
        {

            if (error) {
                throw error;
            }
            else {
                //debuelve las filas como un Json
                callback(null, { "msg": "Registro modificado" });
                //convierte las filas Json a una cadena de texto para Angular
                //callback(null, JSON.stringify(rows));
            }
        });
    }
}

module.exports = docenteModelo;