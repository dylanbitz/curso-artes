const connection = require('../conexion'); 
const docentesXCursoRuta = require('../rutas/docentesXCursoRuta');

var docenteXCurModelo = {};

//Obtener todos los registros de la tabla de paso
docenteXCurModelo.GetListarDoXCurT = function (callback) {
    if (connection)
    {
        var sql = "SELECT " +
        "paso.`IdDocentesCursos`, " +
        "paso.`FechaInicio`, " +
        "paso.`FechaFin`, " +
        "paso.`CargaHoraria`, " +
        "e.Denominacion AS `Estado del curso`, " +
        "CONCAT(d.`Nombre1`, ' ', " +
        "IF(d.`Nombre2` IS NOT NULL AND d.`Nombre2` != '', CONCAT(d.`Nombre2`, ' '), ''), " +
            "d.`Apellido1`, ' ', " +
        "IF(d.`Apellido2` IS NOT NULL AND d.`Apellido2` != '', d.`Apellido2`, '')) AS `Nombre Completo`, " +
        "c.NombreCurso AS `nombre del curso` " +
    "FROM `tb_docentesxcursos` AS paso " +
        "INNER JOIN tb_catalogo_universal AS e ON paso.IdEstadoCurso = e.IdCatalogo " +
        "INNER JOIN tb_docentes AS d ON paso.Docente = d.IdDocente " +
        "INNER JOIN tb_cursos AS c ON paso.curso = c.IdCursos;";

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
//método que llama registros filtrados por docente
docenteXCurModelo.GetMostrarDocente = function (idDocente, callback) {
    if (connection) 
    {
        var sql = "SELECT " +
        "paso.`IdDocentesCursos`, " +
        "paso.`FechaInicio`, " +
        "paso.`FechaFin`, " +
        "paso.`CargaHoraria`, " +
        "e.Denominacion AS `Estado del curso`, " +
        "CONCAT(d.`Nombre1`, ' ', " +
        "IF(d.`Nombre2` IS NOT NULL AND d.`Nombre2` != '', CONCAT(d.`Nombre2`, ' '), ''), " +
            "d.`Apellido1`, ' ', " +
        "IF(d.`Apellido2` IS NOT NULL AND d.`Apellido2` != '', d.`Apellido2`, '')) AS `Nombre Completo`, " +
        "c.NombreCurso AS `nombre del curso` " +
    "FROM `tb_docentesxcursos` AS paso " +
        "INNER JOIN tb_catalogo_universal AS e ON paso.IdEstadoCurso = e.IdCatalogo " +
        "INNER JOIN tb_docentes AS d ON paso.Docente = d.IdDocente " +
        "INNER JOIN tb_cursos AS c ON paso.curso = c.IdCursos " + 
        "WHERE paso.`Docente` = " + connection.escape(idDocente) + " ORDER BY `curso`;";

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
//método que llama registros filtrados por curso
docenteXCurModelo.GetMostrarCurso = function (idCurso, callback)
{
    if (connection) 
    {
        var sql = "SELECT " +
        "paso.`IdDocentesCursos`, " +
        "paso.`FechaInicio`, " +
        "paso.`FechaFin`, " +
        "paso.`CargaHoraria`, " +
        "e.Denominacion AS `Estado del curso`, " +
        "CONCAT(d.`Nombre1`, ' ', " +
        "IF(d.`Nombre2` IS NOT NULL AND d.`Nombre2` != '', CONCAT(d.`Nombre2`, ' '), ''), " +
            "d.`Apellido1`, ' ', " +
        "IF(d.`Apellido2` IS NOT NULL AND d.`Apellido2` != '', d.`Apellido2`, '')) AS `Nombre Completo`, " +
        "c.NombreCurso AS `nombre del curso` " +
    "FROM `tb_docentesxcursos` AS paso " +
        "INNER JOIN tb_catalogo_universal AS e ON paso.IdEstadoCurso = e.IdCatalogo " +
        "INNER JOIN tb_docentes AS d ON paso.Docente = d.IdDocente " +
        "INNER JOIN tb_cursos AS c ON paso.curso = c.IdCursos " +  
        "WHERE paso.`curso` = " + connection.escape(idCurso) + " ;";
        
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

//Método de insertar un registro en la tabla de paso
docenteXCurModelo.PostInsertarDoXCur = function (doXcurData, callback) {
    if (connection) 
    {
        var sql = "INSERT INTO `tb_docentesxcursos` SET ?";

        connection.query(sql, doXcurData, function (error, result)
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


//Método de MODIFICAR o actualizar un registro en la tabla de paso
docenteXCurModelo.PutModificarDoXCur = function (doXcurData, callback) {
    if (connection) 
    {
        var sql = "UPDATE `tb_docentesxcursos` SET `FechaInicio` = " + connection.escape(doXcurData.FechaInicio) +
            ", `FechaFin` = " + connection.escape(doXcurData.FechaFin) +
            ", `CargaHoraria` = " + connection.escape(doXcurData.CargaHoraria) +
            ", `IdEstadoCurso` = " + connection.escape(doXcurData.IdEstadoCurso) +
            ", `Docente` = " + connection.escape(doXcurData.Docente) +
            ", `curso` = " + connection.escape(doXcurData.curso) +
            " WHERE `tb_docentesxcursos`.`IdDocentesCursos` = " + connection.escape(doXcurData.IdDocentesCursos);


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

module.exports = docenteXCurModelo;