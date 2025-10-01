const connection = require('../conexion');
const informeRuta = require('../rutas/informeRuta');

var infoModelo = {};

//Generación de primer informe: Reporte de asistencia de un curso
infoModelo.PostInforme01 = function (inf01, callback) {
    if (connection) {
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
                    "cataUni.Denominacion AS `asistencia`, " +
                    "curso.NombreCurso AS `Nombre del Curso` " +
                "FROM `tb_asistencias` AS `asis` " +
                    "INNER JOIN `tb_alumnos` AS `alumno` ON asis.IdAsistenciaAlumnos = alumno.IdAlumnos " +
                    "INNER JOIN tb_cursos AS `curso` ON asis.AsistenciaDelCurso = curso.IdCursos " +
                    "INNER JOIN tb_catalogo_universal AS cataUni ON asis.IdEstadoAsistencia = cataUni.IdCatalogo " +
                "WHERE asis.IdEstadoAsistencia = " + connection.escape(inf01.estado) +
                " AND curso.IdCursos = " + connection.escape(inf01.idcurso) +
                " AND asis.FechaAsistencia BETWEEN " + connection.escape(inf01.fecha1) + " and " + connection.escape(inf01.fecha2) + ";";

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

//Generación de primer informe: desempeño de un alumno
infoModelo.PostInforme02 = function (inf02, callback) {
    if (connection) {
        var sql = "SELECT " +
                    "CONCAT(a.`Nombre1`, ' ', " +
                    "IF(a.`Nombre2` IS NOT NULL AND a.`Nombre2` != '', CONCAT(a.`Nombre2`, ' '), ''), " +
                    "a.`Apellido1`, ' ', " +
                    "IF(a.`Apellido2` IS NOT NULL AND a.`Apellido2` != '', a.`Apellido2`, '')) " +
                    "AS `Nombre Alumno`, " +
                    "c.NombreCurso AS `Nombre del curso`, " +
                    "n.numero_actividad AS `# Actividad`, " +
                    "n.nota AS nota, " +
                    "AVG(n.`nota`) OVER () AS `promedio nota` " +
                "FROM `tb_notas` AS n " +
                    "INNER JOIN tb_cursos AS c ON n.IdCurso = c.IdCursos " +
                    "INNER JOIN tb_alumnos AS a ON n.IdAlumno = a.IdAlumnos " +
                "WHERE a.`IdAlumnos` = " + connection.escape(inf02.alumno) +
                " AND c.IdCursos = " + connection.escape(inf02.curso) +
                " AND n.fecha_actividad BETWEEN " + connection.escape(inf02.fecha1) + " AND " + connection.escape(inf02.fecha2) + ";";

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

module.exports = infoModelo;