import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgFor } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CursoArtesService } from '../curso-artes.service';

@Component({
  selector: 'app-catalogo-universal',
  standalone: true,
  imports: [RouterLink, RouterOutlet, NgFor, CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './catalogo-universal.component.html',
  styleUrl: './catalogo-universal.component.css'
})
export class CatalogoUniversalComponent {
  //LAS VARIABLES
  title = "MANEJO DE CATALOGO UNIVERSAL";    //Titulo dela página

  //Variables Listado general
  tituloCataUniLista = "";              //Titulo Lista de todos los catalogos
  CataUniT: any = [];                   //Lista de todos los catalogos
  tablacatalogosstotales: any = [];          //Encabezados tabla catalogos totales
  controlLista1 = 1;               //Control para limpiar la lista

  //variables un tipo de catalogo
  titloCataUniTipo = "";                      //Titulo de un solo tipo de catalogo Universal
  CataUniTipo: any = [];                      //Lista de un tipo de Catalogo
  ListaTipos: any = [];                       //Lista de los tipo de Catalogos para el comboBox
  tablaTipoCatalogo: any = [];                //Encabezados tabla un tipo de catalogo

  CataUniCatalogo: any = [];                  //Lista catalogo Catalogo
  titloCataUniEditar = "";                    //Titulo de Color a Editar
  CataUniCataEdi: any = [];                    // Registro del catalogo a editar
  //public valorTipoCat = 0;                    //Variables para pasar parametros a los metodos
  public controlLista2 = 1;                   //Control para limpiar la lista tipo catalogo
  // CataUniCatalogo: any[] = [];                  //Lista catalogo Catalogo
  public valorCatEdit = 0;                    //Variables para pasar parametros a los metodos

  //Grupo para formulario mostrar tipo de Catalogo
  CBCatalogoCatalogo = new FormGroup
  (
    {
      CatCatalogofiltro: new FormControl(),
    }
  );

  //Grupo para crear Catalogos
  CrearCatalogoU = new FormGroup
  (
    {
      CBTipoCatalogo: new FormControl(),
      textNueDenominacion: new FormControl(),
    }
  );

  //Grupo para editar Catalogos
  ActCatalogoU = new FormGroup
  (
    {
      CBCatalogoEdi: new FormControl(),
      CBTipoCatalogoEdi: new FormControl(),
      textNueDenominacionEdi: new FormControl(),
      // textNueTipoCatEdi: new FormControl(),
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
  //Lista de todos los catalogos

  public consultaCatalogosTotales() {

    this.controlLista1 = 1;

    this.servi.getCatalogoTotal().then((data) => {
      console.log(data.data);
      this.CataUniT = data.data;
      this.tituloCataUniLista = "LISTA DE TODOS LOS CATALOGOS";
      this.tablacatalogosstotales[0] = "Id";
      this.tablacatalogosstotales[1] = "Denominacion";
      this.tablacatalogosstotales[2] = "TipoCatalogo";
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

  //para listar los Tipos de catalogos en el comboBox

  public ListarTiposCatalogos() {

    this.servi.getlListCatologos().then((data) =>  //{catalogouiversal:[]}) 
    {
      this.ListaTipos = data.data;
      //this.controlLista2 = 1;

    },
      error => { console.error(error + " ") });

  }

  // Listar un solo tipo de Catalogo

  public ListarCatalogoE() {

    var valorTipoCat = this.CBCatalogoCatalogo.getRawValue()['CatCatalogofiltro'];

    this.controlLista2 = 1;

    this.servi.getlListCatologoEsp('/' + valorTipoCat).then((data) => {

      this.CataUniTipo = data.data;
      const tipoSeleccionado = this.ListaTipos.find((tipo: { IdCatalogo: number, Denominacion: string }) =>
        tipo.IdCatalogo == valorTipoCat);
      const nombreTipo = tipoSeleccionado ? tipoSeleccionado.Denominacion : 'Seleccionado';

      this.titloCataUniTipo = "LISTA DEL CATALOGO DE " + nombreTipo;
      //this.titloCataUniTipo = "LISTA DEL CATALOGO DE " + this.CataUniTipo.Denominacion;
      this.tablaTipoCatalogo[0] = "Id";
      this.tablaTipoCatalogo[1] = "Denominacion";

    },
      error => { console.error(error + " ") });

  }

  //Para insertar una nuevo catalogo
  public InsertarNuevoCatalogo() {
    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo1 = this.CrearCatalogoU.getRawValue()['textNueDenominacion'];
    var datosvalo2 = this.CrearCatalogoU.getRawValue()['CBTipoCatalogo'];


    console.log(" aca 236  denominacion  " + datosvalo1 + " tipo " + datosvalo2);
    //JSON armado
    var cadena = {
      "Denominacion": datosvalo1,
      "TipoCatalogo": datosvalo2,
    };
    console.log(" aca 238 " + cadena);

    //se consume el servicio
    this.servi.CrearCatalogoU(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.CrearCatalogoU.reset();
  }

  //Lista todos los catalogos para el combo de editar
  public listCataEditar() {

    this.servi.getCatalogoTotalOrd().then((data) => {
      this.CataUniCatalogo = data.data;
      //console.log(" aca 234 " + );
    },
      error => { console.log(error) });

  }

  //Consulta un catalogo por Id.
  public SelCataEditar() {
    this.valorCatEdit = this.ActCatalogoU.getRawValue()['CBCatalogoEdi'];

    this.servi.getlCatEdit(this.valorCatEdit).then((data: any) => {

      this.CataUniCataEdi = data.data;

      this.titloCataUniEditar = "CATALOGO A EDITAR";

    },
      error => { console.log(error) });

  }

  // método para actualizar un catalogo .
  public ActualizarCatalogo() {

    //variables para armar el JSON que se va a enviar al Back-End
    var datosvalo1 = this.ActCatalogoU.getRawValue()['CBCatalogoEdi'];
    var datosvalo2 = this.ActCatalogoU.getRawValue()['textNueDenominacionEdi'];
    var datosvalo3 = this.ActCatalogoU.getRawValue()['CBTipoCatalogoEdi'];


    //JSON armado
    var cadena = {
      "IdCatalogo": datosvalo1,
      "Denominacion": datosvalo2,
      "TipoCatalogo": datosvalo3
    };


    //se consume el servicio
    this.servi.ActualizarCatalogoU(cadena).then(res => {
      console.log(res)
    }).catch(err => {
      console.log(err)
    })

    this.ActCatalogoU.reset();
  }

  ngOnInit(): void {
    this.CBCatalogoCatalogo = this.formBuilder.group(
      {
        CatCatalogofiltro: [],
      });

    this.CrearCatalogoU = this.formBuilder.group(
      {
        CBTipoCatalogo: [],
        textNueDenominacion: [],

      });


    this.ActCatalogoU = this.formBuilder.group(
      {
        CBCatalogoEdi: [],
        CBTipoCatalogoEdi: [],
        textNueDenominacionEdi: [],
        // textNueTipoCatEdi:  []
      });


  }
}