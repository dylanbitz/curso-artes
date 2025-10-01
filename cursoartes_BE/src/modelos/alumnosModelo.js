const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const alumnosRuta = require('../rutas/alumnosRuta');

var alumnoModelo = {}; //para poder exportar la clase 


// Obtener todos los registros de la tabla Alumnos
alumnoModelo.GetListarAlumnosT = function (callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql =   "SELECT " + 
                        "`Alu`.`IdAlumnos`, " + 
                        "`TipoDoc`.`Denominacion` AS `tipoDocumento`, " +
                        "`Alu`.`NumDocumento`, " + 
                        "CONCAT(`Alu`.`Nombre1`, ' ', " +
                        "IF(`Alu`.`Nombre2` IS NOT NULL AND `Alu`.`Nombre2` != '', CONCAT(`Alu`.`Nombre2`, ' '), ''), " +
                        "`Alu`.`Apellido1`, ' ', " +
                        "IF(`Alu`.`Apellido2` IS NOT NULL AND `Alu`.`Apellido2` != '', `Alu`.`Apellido2`, '')) AS `NombreCompleto`, " + 
                        "`Alu`.`FechaNacimiento`, " +
                        "`Gen`.`Denominacion` AS `Genero`, " +
                        "`Nac`.`Denominacion` AS `Nacionalidad`, " +
                        "`Disc`.`Denominacion` AS `Discapacidad` " +
                    "FROM `tb_alumnos` AS `Alu` " +
                        "INNER JOIN `tb_catalogo_universal` AS `TipoDoc` ON `Alu`.`IdTipoDocumento` = `TipoDoc`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Gen` ON  `Alu`.`IdGenero` = `Gen`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Nac` ON  `Alu`.`IdNacionalidad` = `Nac`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Disc` ON  `Alu`.`IdDiscapacidad` = `Disc`.`IdCatalogo`;";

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

//método que llama un registro de alumnos, filtrado por el id del alumno 
alumnoModelo.GetMostrarIdAlumnos = function (id_alum, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " + 
                        "`Alu`.`IdAlumnos`, " + 
                        "`TipoDoc`.`Denominacion` AS `tipoDocumento`, " +
                        "`Alu`.`NumDocumento`, " + 
                        "CONCAT(`Alu`.`Nombre1`, ' ', " +
                        "IF(`Alu`.`Nombre2` IS NOT NULL AND `Alu`.`Nombre2` != '', CONCAT(`Alu`.`Nombre2`, ' '), ''), " +
                        "`Alu`.`Apellido1`, ' ', " +
                        "IF(`Alu`.`Apellido2` IS NOT NULL AND `Alu`.`Apellido2` != '', `Alu`.`Apellido2`, '')) AS `NombreCompleto`, " + 
                        "`Alu`.`FechaNacimiento`, " +
                        "`Gen`.`Denominacion` AS `Genero`, " +
                        "`Nac`.`Denominacion` AS `Nacionalidad`, " +
                        "`Disc`.`Denominacion` AS `Discapacidad` " +
                    "FROM `tb_alumnos` AS `Alu` " +
                        "INNER JOIN `tb_catalogo_universal` AS `TipoDoc` ON `Alu`.`IdTipoDocumento` = `TipoDoc`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Gen` ON  `Alu`.`IdGenero` = `Gen`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Nac` ON  `Alu`.`IdNacionalidad` = `Nac`.`IdCatalogo` " +
                        "INNER JOIN `tb_catalogo_universal` AS `Disc` ON  `Alu`.`IdDiscapacidad` = `Disc`.`IdCatalogo` " + 
                    "WHERE `Alu`.`IdAlumnos` = " + connection.escape(id_alum) + ";";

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

//Método de insertar un registro de la tabla alumnos
alumnoModelo.PostInsertarAlumno = function (alumno_data, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "INSERT INTO `tb_alumnos` SET ?";

        connection.query(sql, alumno_data, function (error, result)//crea una conexion con la variable sql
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

//Método de modificar un registro de la tabla alumnos
alumnoModelo.PutModificarAlumno = function (alumno_data, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "UPDATE `tb_alumnos` SET " +
            " `IdTipoDocumento`= " + connection.escape(alumno_data.IdTipoDocumento) +
            ",`NumDocumento`= " + connection.escape(alumno_data.NumDocumento) +
            ",`Nombre1`= " + connection.escape(alumno_data.Nombre1) +
            ",`Nombre2`= " + connection.escape(alumno_data.Nombre2) +
            ",`Apellido1`= " + connection.escape(alumno_data.Apellido1) +
            ",`Apellido2`= " + connection.escape(alumno_data.Apellido2) +
            ",`FechaNacimiento`= " + connection.escape(alumno_data.FechaNacimiento) +
            ",`IdGenero`= " + connection.escape(alumno_data.IdGenero) +
            ",`IdNacionalidad`= " + connection.escape(alumno_data.IdNacionalidad) +
            ",`IdDiscapacidad`= " + connection.escape(alumno_data.IdDiscapacidad) +
            " WHERE `tb_alumnos`.`IdAlumnos` = " + connection.escape(alumno_data.IdAlumnos);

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
module.exports = alumnoModelo;