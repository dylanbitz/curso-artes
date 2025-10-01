const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const cursosRuta = require('../rutas/cursosRuta');

var cursoModelo = {}; //para poder exportar la clase 

//Obtener todos los registros de la tabla cursos
cursoModelo.GetListarCursoT = function (callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
        "curso.IdCursos, " +
        "curso.NombreCurso, " +
        "curso.Descripcion, " +
        "curso.Precio, " +
        "curso.NumerosCupo, " +
        "modalidad.Denominacion AS `modalidad`, " +
        "categoria.Denominacion AS `Categoria del curso`, " +
        "nivel.Denominacion AS `nivel del curso` " +
    "FROM `tb_cursos` AS curso " +
        "INNER JOIN tb_catalogo_universal AS modalidad ON curso.IdTipoModalidad = modalidad.IdCatalogo "+
        "INNER JOIN tb_catalogo_universal AS categoria ON curso.IdAreaCurso = categoria.IdCatalogo " +
        "INNER JOIN tb_catalogo_universal AS nivel ON curso.IdTipoNivel = nivel.IdCatalogo;";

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
//método que llama un registro de tb_cursos
cursoModelo.GetMostrarIdCurso = function (idCurso, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
        "curso.IdCursos, " +
        "curso.NombreCurso, " +
        "curso.Descripcion, " +
        "curso.Precio, " +
        "curso.NumerosCupo, " +
        "modalidad.Denominacion AS `modalidad`, " +
        "categoria.Denominacion AS `Categoria del curso`, " +
        "nivel.Denominacion AS `nivel del curso` " +
    "FROM `tb_cursos` AS curso " +
        "INNER JOIN tb_catalogo_universal AS modalidad ON curso.IdTipoModalidad = modalidad.IdCatalogo "+
        "INNER JOIN tb_catalogo_universal AS categoria ON curso.IdAreaCurso = categoria.IdCatalogo " +
        "INNER JOIN tb_catalogo_universal AS nivel ON curso.IdTipoNivel = nivel.IdCatalogo " + 
        "WHERE `IdCursos` = " + connection.escape(idCurso) + " ;";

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
//obtener registros filtrados por la categoria de un curso
cursoModelo.GetMostrarAreaCurso = function (areaCurso, callback)
{
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
        "curso.IdCursos, " +
        "curso.NombreCurso, " +
        "curso.Descripcion, " +
        "curso.Precio, " +
        "curso.NumerosCupo, " +
        "modalidad.Denominacion AS `modalidad`, " +
        "categoria.Denominacion AS `Categoria del curso`, " +
        "nivel.Denominacion AS `nivel del curso` " +
    "FROM `tb_cursos` AS curso " +
        "INNER JOIN tb_catalogo_universal AS modalidad ON curso.IdTipoModalidad = modalidad.IdCatalogo "+
        "INNER JOIN tb_catalogo_universal AS categoria ON curso.IdAreaCurso = categoria.IdCatalogo " +
        "INNER JOIN tb_catalogo_universal AS nivel ON curso.IdTipoNivel = nivel.IdCatalogo " + 
        "WHERE `IdAreaCurso` = " + connection.escape(areaCurso) + " ;";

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

//obtener registros filtrados por el tipo de nivel de un curso
cursoModelo.GetMostrarTipoNivel = function (tipoNivel, callback)
{
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
        "curso.IdCursos, " +
        "curso.NombreCurso, " +
        "curso.Descripcion, " +
        "curso.Precio, " +
        "curso.NumerosCupo, " +
        "modalidad.Denominacion AS `modalidad`, " +
        "categoria.Denominacion AS `Categoria del curso`, " +
        "nivel.Denominacion AS `nivel del curso` " +
    "FROM `tb_cursos` AS curso " +
        "INNER JOIN tb_catalogo_universal AS modalidad ON curso.IdTipoModalidad = modalidad.IdCatalogo "+
        "INNER JOIN tb_catalogo_universal AS categoria ON curso.IdAreaCurso = categoria.IdCatalogo " +
        "INNER JOIN tb_catalogo_universal AS nivel ON curso.IdTipoNivel = nivel.IdCatalogo " + 
        "WHERE `IdTipoNivel` = " + connection.escape(tipoNivel) + " ;";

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

//Método de insertar un registro en cursos
cursoModelo.PostInsertarCurso = function (cursoData, callback) {
    if (connection)
    {
        var sql = "INSERT INTO `tb_cursos` SET ?";

        connection.query(sql, cursoData, function (error, result)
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


//Método de MODIFICAR o actualizar un registro en cursos
cursoModelo.PutModificarCurso = function (cursoData, callback) {
    if (connection)
    {
        var sql = "UPDATE `tb_cursos` SET `NombreCurso` = " + connection.escape(cursoData.NombreCurso) +
            ", `Descripcion` = " + connection.escape(cursoData.Descripcion) +
            ", `Precio` = " + connection.escape(cursoData.Precio) +
            ", `NumerosCupo` = " + connection.escape(cursoData.NumerosCupo) +
            ", `IdTipoModalidad` = " + connection.escape(cursoData.IdTipoModalidad) +
            ", `IdAreaCurso` = " + connection.escape(cursoData.IdAreaCurso) +
            ", `IdTipoNivel` = " + connection.escape(cursoData.IdTipoNivel) +
            " WHERE `tb_cursos`.`IdCursos` = " + connection.escape(cursoData.IdCursos);


        connection.query(sql, function (error, result)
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

module.exports = cursoModelo;