const connection = require('../conexion'); //requiere de una conexion y esta linea la hace
const contactosRuta = require('../rutas/contactosRuta');

var contactoModelo = {}; //para poder exportar la clase 

//Obtener todos los registros de la tabla contactos
contactoModelo.GetListarContactosT = function (callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = 	"SELECT " +
                        "contacto.`IdContacto`, " +
                        "contacto.`DatoContacto`, " +
                        "contacto.`Vigente`, " +
                        "CONCAT(alumno.`Nombre1`, ' ', " +
                            "IF(alumno.`Nombre2` IS NOT NULL AND alumno.`Nombre2` != '', CONCAT(alumno.`Nombre2`, ' '), ''), " +
                            "alumno.`Apellido1`, ' ', " +
                            "IF(alumno.`Apellido2` IS NOT NULL AND alumno.`Apellido2` != '', alumno.`Apellido2`, '')) " +
                        "AS `Nombre Completo`, " +
                        "tipo.Denominacion AS `tipo de Contacto` " +
                    "FROM `tb_contactos` AS contacto " +
                        "INNER JOIN tb_alumnos AS alumno ON contacto.IdContactoAlumnos = alumno.IdAlumnos " +
                        "INNER JOIN tb_catalogo_universal AS tipo ON contacto.IdTipoContacto = tipo.IdCatalogo;";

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
//método que llama uno/varios registros filtrado por persona
contactoModelo.GetMostrarContactoDePer = function (idContacto, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "SELECT " +
                        "contacto.`IdContacto`, " +
                        "contacto.`DatoContacto`, " +
                        "contacto.`Vigente`, " +
                        "CONCAT(alumno.`Nombre1`, ' ', " +
                            "IF(alumno.`Nombre2` IS NOT NULL AND alumno.`Nombre2` != '', CONCAT(alumno.`Nombre2`, ' '), ''), " +
                            "alumno.`Apellido1`, ' ', " +
                            "IF(alumno.`Apellido2` IS NOT NULL AND alumno.`Apellido2` != '', alumno.`Apellido2`, '')) " +
                        "AS `Nombre Completo`, " +
                        "tipo.Denominacion AS `tipo de Contacto` " +
                    "FROM `tb_contactos` AS contacto " +
                        "INNER JOIN tb_alumnos AS alumno ON contacto.IdContactoAlumnos = alumno.IdAlumnos " +
                        "INNER JOIN tb_catalogo_universal AS tipo ON contacto.IdTipoContacto = tipo.IdCatalogo " + 
                    "WHERE `IdContactoAlumnos` = " + connection.escape(idContacto) + " ;";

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

//Método de insertar un registro en la tabla contactos
contactoModelo.PostInsertarContacto = function (contactoData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "INSERT INTO `tb_contactos` SET ?";

        connection.query(sql, contactoData, function (error, result)//crea una conexion con la variable sql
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


//Método de MODIFICAR o actualizar un registro en la tabla contactos
contactoModelo.PutModificarContacto = function (contactoData, callback) {
    if (connection) //si hay conexion creamos una variable sql
    {
        var sql = "UPDATE `tb_contactos` SET `DatoContacto` = " + connection.escape(contactoData.DatoContacto) +
            ", `Vigente` = " + connection.escape(contactoData.Vigente) +
            ", `IdContactoAlumnos` = " + connection.escape(contactoData.IdContactoAlumnos) +
            ", `IdTipoContacto` = " + connection.escape(contactoData.IdTipoContacto) +
            " WHERE `tb_contactos`.`IdContacto` = " + connection.escape(contactoData.IdContacto);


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

module.exports = contactoModelo;