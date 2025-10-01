import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgFor } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CursoArtesService } from '../curso-artes.service';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [RouterLink, RouterOutlet, NgFor, CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './cursos.component.html',
  styleUrl: './cursos.component.css'
})
export class CursosComponent {

  resp = "";
  //Variables Listado general
  tituloCursoLista = "";
  CursoT: any = [];
  tablacursostotales: any = [];
  controlLista1 = 1;
  public controlLista2 = 1;

  //variables un tipo de catalogo
  titloCursoTipo = "";
  Curso: any = [];
  ListaCurso: any = [];
  tablaCurso: any = [];

  //para insertar
  TipoModalidad: any = [];          //Lista catalogo
  AreaCurso: any = [];              //Lista catalogo
  TipoNivel: any = [];              //Lista catalogo
  titloTipModalidad = "";           //Titulo
  tipModalidad: any = [];           // Registro del catalogo
  public valorTipModalidad = 0;     //Variables para pasar parametros
  titloAreaCur = "";                //Titulo
  AreaCur: any = [];                // Registro del catalogo
  public valorAreaCur = 0;          //Variables para pasar parametros
  titloTipNivel = "";               //Titulo
  TipNivel: any = [];               // Registro del catalogo
  public valorTipNivel = 0;         //Variables para pasar parametros

  //para modificar
  CurCurso: any = [];               //Lista catalogo
  titloCursoEditar = "";            //Titulo de Curso a Editar
  CurCursoEdi: any = [];            // Registro del catalogo a editar
  public valorCursoEdit = 0;        //Variables para pasar parametros

  CBCursoCurso = new FormGroup
    (
      {
        CursoCursofiltro: new FormControl(),
      }
    );

  //Grupo para crear Cursos
  CrearCurso = new FormGroup
    (
      {
        textNombreCurso: new FormControl(),
        textDescripcion: new FormControl(),
        textPrecio: new FormControl(),
        textNumerosCupo: new FormControl(),
        CBTipoModalidad: new FormControl(),
        CBAreaCurso: new FormControl(),
        CBTipoNivel: new FormControl(),
      }
    );

  //Grupo para actualizar Cursos
  ActualizarCurso = new FormGroup
    (
      {
        CBid: new FormControl(),
        textNombreCursoE: new FormControl(),
        textDescripcionE: new FormControl(),
        textPrecioE: new FormControl(),
        textNumerosCupoE: new FormControl(),
        CBTipoModalidadE: new FormControl(),
        CBAreaCursoE: new FormControl(),
        CBTipoNivelE: new FormControl(),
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
  //Lista de todos los cursos

  public consultaCursosTotales() {

    this.controlLista1 = 1;

    this.servi.getCursoTotal().then((data) => {
      console.log(data.data);
      this.CursoT = data.data;
      this.tituloCursoLista = "LISTA DE TODOS LOS CURSOS";
      this.tablacursostotales[0] = "IdCursos";
      this.tablacursostotales[1] = "Nombre Curso";
      this.tablacursostotales[2] = "Descripcion";
      this.tablacursostotales[3] = "Precio";
      this.tablacursostotales[4] = "Numeros Cupo";
      this.tablacursostotales[5] = "Tipo Modalidad";
      this.tablacursostotales[6] = "Area Curso";
      this.tablacursostotales[7] = "Tipo Nivel";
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

  //para listar los nombres de cursos en el comboBox
  public ListarCursos() {

    this.servi.getlListCursos().then((data) =>
    {
      this.ListaCurso = data.data;
    },
      error => { console.error(error + " ") });

  }

  // Listar un solo Curso
  public ListarCursoE() {

    var valorIdCurso = this.CBCursoCurso.getRawValue()['CursoCursofiltro'];

    this.controlLista2 = 1;

    this.servi.getlListCursoEsp('/' + valorIdCurso).then((data) => {

      this.Curso = data.data;
      const cursoSeleccionado = this.ListaCurso.find((curso: { IdCursos: number, NombreCurso: string }) =>
        curso.IdCursos == valorIdCurso);
      const nombreCurso = cursoSeleccionado ? cursoSeleccionado.NombreCurso : 'Seleccionado';

      this.titloCursoTipo = "Curso: " + nombreCurso;
      this.tablaCurso[0] = "IdCursos";
      this.tablaCurso[1] = "Nombre Curso";
      this.tablaCurso[2] = "Descripcion";
      this.tablaCurso[3] = "Precio";
      this.tablaCurso[4] = "Numeros Cupo";
      this.tablaCurso[5] = "Tipo Modalidad";
      this.tablaCurso[6] = "Area Curso";
      this.tablaCurso[7] = "Tipo Nivel";

    },
      error => { console.error(error + " ") });

  }

  //Para insertar un nuevo curso
  public InsertarNuevoCurso() {
    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo1 = this.CrearCurso.getRawValue()['textNombreCurso'];
    var datosvalo2 = this.CrearCurso.getRawValue()['textDescripcion'];
    var datosvalo3 = this.CrearCurso.getRawValue()['textPrecio'];
    var datosvalo4 = this.CrearCurso.getRawValue()['textNumerosCupo'];
    var datosvalo5 = this.CrearCurso.getRawValue()['CBTipoModalidad'];
    var datosvalo6 = this.CrearCurso.getRawValue()['CBAreaCurso'];
    var datosvalo7 = this.CrearCurso.getRawValue()['CBTipoNivel'];

    //JSON armado
    var cadena = {
      "NombreCurso": datosvalo1,
      "Descripcion": datosvalo2,
      "Precio": datosvalo3,
      "NumerosCupo": datosvalo4,
      "IdTipoModalidad": datosvalo5,
      "IdAreaCurso": datosvalo6,
      "IdTipoNivel": datosvalo7,
    };

    //se consume el servicio
    this.servi.CrearCurso(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.CrearCurso.reset();
  }

  //para listar los Tipos de modalidad en el comboBox
  public ListarTipoModalidad() {

    this.servi.getListTipoModalidad().then((data) =>
    {
      this.TipoModalidad = data.data;
    },
      error => { console.error(error + " ") });
  }

  //para listar las Areas de curso en el comboBox
  public ListarAreaCurso() {

    this.servi.getListAreaCurso().then((data) =>
    {
      this.AreaCurso = data.data;
    },
      error => { console.error(error + " ") });
  }

  //para listar los Tipos de nivel en el comboBox
  public ListarTipoNivel() {

    this.servi.getListTipoNivel().then((data) =>
    {
      this.TipoNivel = data.data;
    },
      error => { console.error(error + " ") });
  }

  //----MODIFICAR
  //Para modificar un curso
  public ModificarCurso() {
    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo0 = this.ActualizarCurso.getRawValue()['CBid'];
    var datosvalo1 = this.ActualizarCurso.getRawValue()['textNombreCursoE'];
    var datosvalo2 = this.ActualizarCurso.getRawValue()['textDescripcionE'];
    var datosvalo3 = this.ActualizarCurso.getRawValue()['textPrecioE'];
    var datosvalo4 = this.ActualizarCurso.getRawValue()['textNumerosCupoE'];
    var datosvalo5 = this.ActualizarCurso.getRawValue()['CBTipoModalidadE'];
    var datosvalo6 = this.ActualizarCurso.getRawValue()['CBAreaCursoE'];
    var datosvalo7 = this.ActualizarCurso.getRawValue()['CBTipoNivelE'];

    //JSON armado
    var cadena = {
      "IdCursos": datosvalo0,
      "NombreCurso": datosvalo1,
      "Descripcion": datosvalo2,
      "Precio": datosvalo3,
      "NumerosCupo": datosvalo4,
      "IdTipoModalidad": datosvalo5,
      "IdAreaCurso": datosvalo6,
      "IdTipoNivel": datosvalo7,
    };

    //se consume el servicio
    this.servi.ActualizarCurso(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.ActualizarCurso.reset();
  }

  //Lista todos los cursos para el combo de editar
  public listCursoEditar() {

    this.servi.getCursosOrd().then((data) => {
      this.CurCurso = data.data;
    },
      error => { console.log(error) });

  }

  //Consulta un curso por Id.
  public SelCursoEditar() {
    this.CurCursoEdi = [];
    this.resp = this.CurCursoEdi
    console.log('Respuesta del backend:', this.resp);
    this.valorCursoEdit = this.ActualizarCurso.getRawValue()['CBid'];

    this.servi.getlCursoEdit(this.valorCursoEdit).then((data: any) => {

      this.CurCursoEdi = data.data;

      this.titloCursoEditar = "CURSO A EDITAR";

    },
      error => { console.log(error) });

  }

  ngOnInit(): void {
    this.CBCursoCurso = this.formBuilder.group(
      {
        CursoCursofiltro: [],
      });

    this.CrearCurso = this.formBuilder.group(
      {
        textNombreCurso: [],
        textDescripcion: [],
        textPrecio: [],
        textNumerosCupo: [],
        CBTipoModalidad: [],
        CBAreaCurso: [],
        CBTipoNivel: [],
      });

    this.ActualizarCurso = this.formBuilder.group(
      {
        CBid: [],
        textNombreCursoE: [],
        textDescripcionE: [],
        textPrecioE: [],
        textNumerosCupoE: [],
        CBTipoModalidadE: [],
        CBAreaCursoE: [],
        CBTipoNivelE: [],
      });
  }
}