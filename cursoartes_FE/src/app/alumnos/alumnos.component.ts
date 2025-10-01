import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgFor } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CursoArtesService } from '../curso-artes.service';

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [RouterLink, RouterOutlet, NgFor, CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './alumnos.component.html',
  styleUrl: './alumnos.component.css'
})
export class AlumnosComponent {


  resp = "";
  //Variables Listado general
  tituloAlumnoLista = "";
  AlumnoT: any = [];
  tablaalumnosstotales: any = [];
  controlLista1 = 1;
  public controlLista2 = 1;

  //variables un tipo de catalogo
  titloAlumTipo = "";
  Alum: any = [];
  ListaAlum: any = [];
  tablaAlumno: any = [];

  //para insertar
  tipDoc: any = [];                  //Lista catalogo Catalogo
  Generos: any = [];                  //Lista catalogo Catalogo
  Nacionalidad: any = [];                  //Lista catalogo Catalogo
  Discapacidad: any = [];                  //Lista catalogo Catalogo
  titloTipDoc = "";                    //Titulo de Color a Editar
  tipDoc11: any = [];                    // Registro del catalogo a editar
  public valorTipDoc = 0;                    //Variables para pasar parametros a los metodos
  titloGen = "";                    //Titulo de Color a Editar
  Gen: any = [];                    // Registro del catalogo a editar
  public valorGen = 0;                    //Variables para pasar parametros a los metodo
  titloNac = "";                    //Titulo de Color a Editar
  Nac: any = [];                    // Registro del catalogo a editar
  public valorNac = 0;                    //Variables para pasar parametros a los metodo
  titloDisc = "";                    //Titulo de Color a Editar
  Disc: any = [];                    // Registro del catalogo a editar
  public valorDisc = 0;                    //Variables para pasar parametros a los metodo

  //para modificar
  AluAlum: any = [];                  //Lista catalogo Catalogo
  titloAlumnoEditar = "";                    //Titulo de Color a Editar
  AluAlumEdi: any = [];                    // Registro del catalogo a editar
  public valorAluEdit = 0;                    //Variables para pasar parametros a los metodos

  CBAlumnoAlumno = new FormGroup
    (
      {
        AluAlumnofiltro: new FormControl(),
      }
    );

  //Grupo para crear Catalogos
  CrearAlumno = new FormGroup
    (
      {
        CBTipoDoc: new FormControl(),
        textNombre1: new FormControl(),
        textNombre2: new FormControl(),
        textApellido1: new FormControl(),
        textApellido2: new FormControl(),
        textnumDoc: new FormControl(),
        textFechaNacimiento: new FormControl(),
        CBGenero: new FormControl(),
        CBNacionalidad: new FormControl(),
        CBDiscapacidad: new FormControl(),
      }
    );

  //Grupo para crear Catalogos
  ActualizarAlumno = new FormGroup
    (
      {
        CBid: new FormControl(),
        CBTipoDocE: new FormControl(),
        textNombre1E: new FormControl(),
        textNombre2E: new FormControl(),
        textApellido1E: new FormControl(),
        textApellido2E: new FormControl(),
        textnumDocE: new FormControl(),
        textFechaNacimientoE: new FormControl(),
        CBGeneroE: new FormControl(),
        CBNacionalidadE: new FormControl(),
        CBDiscapacidadE: new FormControl(),
      }
    );

  constructor
    (
      private formBuilder: FormBuilder,
      private servi: CursoArtesService,
      Router: Router,
    ) { }

  //=============================================================
  //LOS CRUD
  //=============================================================
  //Lista de todos los alumnos

  public consultaAlumnosTotales() {

    this.controlLista1 = 1;

    this.servi.getAlumnoTotal().then((data) => {
      console.log(data.data);
      this.AlumnoT = data.data;
      this.tituloAlumnoLista = "LISTA DE TODOS LOS ALUMNOS";
      this.tablaalumnosstotales[0] = "IdAlumnos";
      this.tablaalumnosstotales[1] = "tipo documento";
      this.tablaalumnosstotales[2] = "NumDocumento";
      this.tablaalumnosstotales[3] = "Nombre Completo";
      this.tablaalumnosstotales[4] = "FechaNacimiento";
      this.tablaalumnosstotales[5] = "Genero";
      this.tablaalumnosstotales[6] = "Nacionalidad";
      this.tablaalumnosstotales[7] = "Discapacidad";
    },
      error => { console.error(error + " ") });
  }

  //para Limpiar la lista
  public LimpiarLista1() {
    this.controlLista1 = 0;
  }
  public LimpiarLista2() {
    this.controlLista2 = 0;
  }

  //para listar los nombres de alumnos en el comboBox
  public ListarAlumnos() {

    this.servi.getlListAlumnos().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.ListaAlum = data.data;
    },
      error => { console.error(error + " ") });

  }

  // Listar un solo Alumno
  public ListarAlumnoE() {

    var valorIdAlum = this.CBAlumnoAlumno.getRawValue()['AluAlumnofiltro'];

    this.controlLista2 = 1;

    this.servi.getlListAlumnoEsp('/' + valorIdAlum).then((data) => {

      this.Alum = data.data;
      const tipoSeleccionado = this.ListaAlum.find((tipo: { IdAlumnos: number, NombreCompleto: string }) =>
        tipo.IdAlumnos == valorIdAlum);
      const nombreTipo = tipoSeleccionado ? tipoSeleccionado.NombreCompleto : 'Seleccionado';

      this.titloAlumTipo = "Alumno: " + nombreTipo;
      this.tablaAlumno[0] = "IdAlumnos";
      this.tablaAlumno[1] = "tipo documento";
      this.tablaAlumno[2] = "NumDocumento";
      this.tablaAlumno[3] = "Nombre Completo";
      this.tablaAlumno[4] = "FechaNacimiento";
      this.tablaAlumno[5] = "Genero";
      this.tablaAlumno[6] = "Nacionalidad";
      this.tablaAlumno[7] = "Discapacidad";

    },
      error => { console.error(error + " ") });

  }

  //Para insertar una nuevo alumno
  public InsertarNuevoAlumno() {
    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo1 = this.CrearAlumno.getRawValue()['CBTipoDoc'];
    var datosvalo2 = this.CrearAlumno.getRawValue()['textnumDoc'];
    var datosvalo3 = this.CrearAlumno.getRawValue()['textNombre1'];
    var datosvalo4 = this.CrearAlumno.getRawValue()['textNombre2'];
    var datosvalo5 = this.CrearAlumno.getRawValue()['textApellido1'];
    var datosvalo6 = this.CrearAlumno.getRawValue()['textApellido2'];
    var datosvalo7 = this.CrearAlumno.getRawValue()['textFechaNacimiento'];
    var datosvalo8 = this.CrearAlumno.getRawValue()['CBGenero'];
    var datosvalo9 = this.CrearAlumno.getRawValue()['CBNacionalidad'];
    var datosvalo10 = this.CrearAlumno.getRawValue()['CBDiscapacidad'];

    //JSON armado
    var cadena = {
      "IdTipoDocumento": datosvalo1,
      "NumDocumento": datosvalo2,
      "Nombre1": datosvalo3,
      "Nombre2": datosvalo4,
      "Apellido1": datosvalo5,
      "Apellido2": datosvalo6,
      "FechaNacimiento": datosvalo7,
      "IdGenero": datosvalo8,
      "IdNacionalidad": datosvalo9,
      "IdDiscapacidad": datosvalo10,
    };

    //se consume el servicio
    this.servi.CrearAlumno(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.CrearAlumno.reset();
  }
  //para listar los Tipos de documento en el comboBox
  public ListarTipDoc() {

    this.servi.getListTipDoc().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.tipDoc = data.data;
    },
      error => { console.error(error + " ") });
  }
  //para listar los Tipos de documento en el comboBox
  public ListarGeneros() {

    this.servi.getListGenero().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.Generos = data.data;
    },
      error => { console.error(error + " ") });
  }

  public ListarNacionalidad() {

    this.servi.getListNacionalidad().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.Nacionalidad = data.data;
    },
      error => { console.error(error + " ") });
  }
  //para listar los Tipos de documento en el comboBox
  public ListarDiscapacidad() {

    this.servi.getListDisc().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.Discapacidad = data.data;
    },
      error => { console.error(error + " ") });
  }

  //----MODIFICAR
  //Para insertar una nuevo alumno
  public ModificarAlumno() {
    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo0 = this.ActualizarAlumno.getRawValue()['CBid'];
    var datosvalo1 = this.ActualizarAlumno.getRawValue()['CBTipoDocE'];
    var datosvalo2 = this.ActualizarAlumno.getRawValue()['textnumDocE'];
    var datosvalo3 = this.ActualizarAlumno.getRawValue()['textNombre1E'];
    var datosvalo4 = this.ActualizarAlumno.getRawValue()['textNombre2E'];
    var datosvalo5 = this.ActualizarAlumno.getRawValue()['textApellido1E'];
    var datosvalo6 = this.ActualizarAlumno.getRawValue()['textApellido2E'];
    var datosvalo7 = this.ActualizarAlumno.getRawValue()['textFechaNacimientoE'];
    var datosvalo8 = this.ActualizarAlumno.getRawValue()['CBGeneroE'];
    var datosvalo9 = this.ActualizarAlumno.getRawValue()['CBNacionalidadE'];
    var datosvalo10 = this.ActualizarAlumno.getRawValue()['CBDiscapacidadE'];

    //JSON armado
    var cadena = {
      "IdAlumnos": datosvalo0,
      "IdTipoDocumento": datosvalo1,
      "NumDocumento": datosvalo2,
      "Nombre1": datosvalo3,
      "Nombre2": datosvalo4,
      "Apellido1": datosvalo5,
      "Apellido2": datosvalo6,
      "FechaNacimiento": datosvalo7,
      "IdGenero": datosvalo8,
      "IdNacionalidad": datosvalo9,
      "IdDiscapacidad": datosvalo10,
    };

    //se consume el servicio
    this.servi.ActualizarAlumno(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.ActualizarAlumno.reset();
  }

  //Lista todos los catalogos para el combo de editar
  public listAluEditar() {

    this.servi.getAlumnosOrd().then((data) => {
      this.AluAlum = data.data;
      //console.log(" aca 234 " + );
    },
      error => { console.log(error) });

  }

  //Consulta un catalogo por Id.
  public SelAluEditar() {
    this.AluAlumEdi = [];
    this.resp = this.AluAlumEdi
    console.log('Respuesta del backend:', this.resp);
    this.valorAluEdit = this.ActualizarAlumno.getRawValue()['CBid'];

    this.servi.getlAluEdit(this.valorAluEdit).then((data: any) => {

      this.AluAlumEdi = data.data;

      this.titloAlumnoEditar = "ALUMNO A EDITAR";

    },
      error => { console.log(error) });

  }

    ngOnInit(): void {
    this.CBAlumnoAlumno = this.formBuilder.group(
      {
        AluAlumnofiltro: [],
      });

    this.CrearAlumno = this.formBuilder.group(
      {
        CBTipoDoc: [],
        textnumDoc: [],
        textNombre1: [],
        textNombre2: [],
        textApellido1: [],
        textApellido2: [],
        textFechaNacimiento: [],
        CBGenero: [],
        CBNacionalidad: [],
        CBDiscapacidad: [],

      });


    this.ActualizarAlumno = this.formBuilder.group(
      {
        CBid: [],
        CBTipoDocE: [],
        textnumDocE: [],
        textNombre1E: [],
        textNombre2E: [],
        textApellido1E: [],
        textApellido2E: [],
        textFechaNacimientoE: [],
        CBGeneroE: [],
        CBNacionalidadE: [],
        CBDiscapacidadE: [],
        // textNueTipoCatEdi:  []
      });


  }
}
