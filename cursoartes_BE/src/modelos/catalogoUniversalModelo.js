const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const CataUniRuta = require('../rutas/cataUniRuta');

var cataUniModelo = {}; //para poder exportar la clase 

//Obtener todos los registros del Catalogo Universal
cataUniModelo.GetListarCatalogoUT = function (callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql =   "SELECT " +
                        "t.IdCatalogo, " +
                        "t.Denominacion, " +
                        "u.Denominacion AS `TipoDeCatalogo` " +
                    "FROM `tb_catalogo_universal` U " +
	                    "INNER JOIN tb_catalogo_universal T ON U.IdCatalogo = T.TipoCatalogo;";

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
//método que llama registros filtrados por el tipo de catálogo
cataUniModelo.GetTipoCatalogoU = function (tipocat, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT `IdCatalogo`, `Denominacion`, `TipoCatalogo` FROM `tb_catalogo_universal` WHERE `TipoCatalogo` = " + connection.escape(tipocat) + " ORDER BY `Denominacion`;";//después del where y anter del order by + connection.escape(tipcat);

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
//método para obtener un solo registro con el ID
cataUniModelo.GetMostrarIdCatalogoU = function (IdCatalogo, callback) //crear otra funcion que muestre la llave foranea
{
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT `IdCatalogo`, `Denominacion`, `TipoCatalogo` FROM `tb_catalogo_universal` WHERE `IdCatalogo` = " + connection.escape(IdCatalogo) + " ;";//después del where y anter del order by + connection.escape(tipcat);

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
//Método de insertar un registro en el Catalogo Universal
cataUniModelo.PostInsertarCatalogoU = function (CataUniData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "INSERT INTO `tb_catalogo_universal` SET ?";

        connection.query(sql, CataUniData, function (error, result)//crea una conexion con la variable sql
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

//Método de MODIFICAR o actualizar un registro en el Catalogo Universal
cataUniModelo.PutModificarCatalogoU = function (CataUniData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "UPDATE `tb_catalogo_universal` SET `Denominacion` = " + connection.escape(CataUniData.Denominacion) +
            ", `TipoCatalogo` = " + connection.escape(CataUniData.TipoCatalogo) +
            " WHERE `tb_catalogo_universal`.`IdCatalogo` = " + connection.escape(CataUniData.IdCatalogo);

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

module.exports = cataUniModelo;