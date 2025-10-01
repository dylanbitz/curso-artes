const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const asistenciasRuta = require('../rutas/asistenciasRuta');

var asistenciaModelo = {}; //para poder exportar la clase 

//Obtener todos los registros del la tabla asistencia
asistenciaModelo.GetListarAsistenciasT = function (callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql =   "SELECT " +
                        "`asis`.`IdAsistencias`," +
                        "`asis`.`FechaAsistencia`, " +
                        "`asis`.`HoraInicio`, " +
                        "`asis`.`HoraFin`, " +
                        "`asis`.`Observaciones`, " +
                        "CONCAT(`alumno`.`Nombre1`, ' ', " +
                            "IF(`alumno`.`Nombre2` IS NOT NULL AND `alumno`.`Nombre2` != '', CONCAT(`alumno`.`Nombre2`, ' '), ''), " +
                            "`alumno`.`Apellido1`, ' ', " +
                            "IF(`alumno`.`Apellido2` IS NOT NULL AND `alumno`.`Apellido2` != '', `alumno`.`Apellido2`, '')) AS `Nombre Completo`, " +
                        "`estado`.`Denominacion` AS `Estado de la asistencia`, " +
                        "`curso`.`NombreCurso` AS `Nombre del curso` " +
                    "FROM `tb_asistencias` AS `asis` " +
                        "INNER JOIN `tb_alumnos` AS `alumno` ON `asis`.`IdAsistencias` = `alumno`.`IdAlumnos` " +
                        "INNER JOIN `tb_catalogo_universal` AS `estado` ON `asis`.`IdEstadoAsistencia` = `estado`.`IdCatalogo` " +
                        "INNER JOIN `tb_cursos` AS `curso` ON `asis`.`AsistenciaDelCurso` = `curso`.`IdCursos`;";
        connection.query(sql, function (error, rows)//crea una conexion con la variable sql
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
//obtener un solo registro con el ID de la asistencia
asistenciaModelo.GetMostrarIdAsistencia = function (IdAsistencia, callback) //crear otra funcion que muestre la llave foranea
{
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
                        "`asis`.`IdAsistencias`, " +
                        "`asis`.`FechaAsistencia`, " +
                        "`asis`.`HoraInicio`, " +
                        "`asis`.`HoraFin`, " +
                        "`asis`.`Observaciones`, " +
                        "CONCAT(`alumno`.`Nombre1`, ' ', " +
                            "IF(`alumno`.`Nombre2` IS NOT NULL AND `alumno`.`Nombre2` != '', CONCAT(`alumno`.`Nombre2`, ' '), ''), " +
                            "`alumno`.`Apellido1`, ' ', " +
                            "IF(`alumno`.`Apellido2` IS NOT NULL AND `alumno`.`Apellido2` != '', `alumno`.`Apellido2`, '')) AS `Nombre Completo`, " +
                        "`estado`.`Denominacion` AS `Estado de la asistencia`, " +
                        "`curso`.`NombreCurso` AS `Nombre del curso` " +
                    "FROM `tb_asistencias` AS `asis` " +
                        "INNER JOIN `tb_alumnos` AS `alumno` ON `asis`.`IdAsistencias` = `alumno`.`IdAlumnos` " +
                        "INNER JOIN `tb_catalogo_universal` AS `estado` ON `asis`.`IdEstadoAsistencia` = `estado`.`IdCatalogo` " +
                        "INNER JOIN `tb_cursos` AS `curso` ON `asis`.`AsistenciaDelCurso` = `curso`.`IdCursos` " + 
                    "WHERE `asis`.`IdAsistencias` = " + connection.escape(IdAsistencia) + " ;";

        connection.query(sql, function (error, rows)//crea una conexion con la variable sql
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

//método que llama un registro de asistencia filtrado por curso
asistenciaModelo.PostMostrarAsistenciasUnCurso = function (dataAsis, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
	                "asis.IdAsistencias, " +
	                "asis.`FechaAsistencia`, " +
                    "asis.`HoraInicio`, " +
                    "asis.`HoraFin`, " +
                    "asis.`Observaciones`, " +
                    "CONCAT(alumno.`Nombre1`, ' ', " +
                    "IF(alumno.`Nombre2` IS NOT NULL AND alumno.`Nombre2` != '', CONCAT(alumno.`Nombre2`, ' '), ''), " +
                    "alumno.`Apellido1`, ' ', " +
                    "IF(alumno.`Apellido2` IS NOT NULL AND alumno.`Apellido2` != '', alumno.`Apellido2`, '')) " +
                    "AS `Nombre Completo`, " +
                    "cataUni.Denominacion AS asistencia, " +
                    "curso.NombreCurso " +
                "FROM `tb_asistencias` AS `asis` " +
	                "INNER JOIN `tb_alumnos` AS `alumno` ON asis.IdAsistenciaAlumnos = alumno.IdAlumnos " +
                    "INNER JOIN tb_cursos AS `curso` ON asis.AsistenciaDelCurso = curso.IdCursos " +
                    "INNER JOIN tb_catalogo_universal AS cataUni ON asis.IdEstadoAsistencia = cataUni.IdCatalogo " +
                "WHERE curso.IdCursos = " + connection.escape(dataAsis.idcurso) + ";";

        connection.query(sql, function (error, rows) {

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

//Método de insertar un registro en la tabla asistencia
asistenciaModelo.PostInsertarAsistencia = function (asisData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "INSERT INTO `tb_asistencias` SET ?";

        connection.query(sql, asisData, function (error, result)//crea una conexion con la variable sql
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
//Método de MODIFICAR o actualizar un registro en la tabla asistencia
asistenciaModelo.PutModificarAsistencia = function (asisData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "UPDATE `tb_asistencias` SET " +
            " `FechaAsistencia` = " + connection.escape(asisData.FechaAsistencia) +
            ", `HoraInicio` = " + connection.escape(asisData.HoraInicio) +
            ", `HoraFin` = " + connection.escape(asisData.HoraFin) +
            ", `Observaciones` = " + connection.escape(asisData.Observaciones) +
            ", `IdAsistenciaAlumnos` = " + connection.escape(asisData.IdAsistenciaAlumnos) +
            ", `IdEstadoAsistencia` = " + connection.escape(asisData.IdEstadoAsistencia) +
            ", `AsistenciaDelCurso` = " + connection.escape(asisData.AsistenciaDelCurso) +
            " WHERE `tb_asistencias`.`IdAsistencias` = " + connection.escape(asisData.IdAsistencias);

        connection.query(sql, function (error, result)//crea una conexion con la variable sql
        {
            //se muestra el mensaje correspondiente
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

module.exports = asistenciaModelo;