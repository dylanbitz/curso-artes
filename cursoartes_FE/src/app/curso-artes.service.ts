import { Injectable } from '@angular/core';
import axios from 'axios';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpResponse } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';

const httpOptions =
{
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})

export class CursoArtesService {
  private Url: string = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  getCatalogo() {
    return this.http.get('/api/catalogo');
  }

  private extractData(res: Response) {

    let body = JSON.parse('' + res);
    return body || {};
  }



  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      console.log(`${operation} failed: ${error.message}`);
      return of(result as T)

    };
  }

  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  // SERVICIO  CATALOGO UNIVERSAL
  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

  getCatalogoTotal(): Promise<any> {
    return axios.get(this.Url + "/Universal");
  }

  getlListCatologos(): Promise<any> {
    return axios.get(this.Url + "/Universal/1");

  }

  //Lista el tipo de catalogo que se seleciono
  getlListCatologoEsp(tipcat: any): Promise<any> {
    return axios.get(this.Url + "/Universal" + tipcat);

  }

  // Método para insertar un nuevo Catalogo
  async CrearCatalogoU(Dato: any): Promise<any> {

    return new Promise((resolve, reject) => {
      this.http.post(this.Url + "/Universal", Dato, httpOptions).toPromise()
    });
  }

  // Método para modificar un Catalogo
  async ActualizarCatalogoU(Dato: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.http.put(this.Url + "/Universal", Dato, httpOptions).toPromise()
    });

  }

  //lista todos los catalogos que hay
  getCatalogoTotalOrd(): Promise<any> {
    return axios.get(this.Url + "/Universal");

  }

  // lista el registro selecionado por ID
  getlCatEdit(Id: any): Promise<any> {
    return axios.get(this.Url + "/Universal/IdRegistro/" + Id);

  }
    
  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  // SERVICIO ALUMNO
  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  getAlumnoTotal(): Promise<any> {
    return axios.get(this.Url + "/alumnos");
  }

  getlListAlumnos(): Promise<any> {
    return axios.get(this.Url + "/alumnos");

  }
  //Lista el alumno por la ID
  getlListAlumnoEsp(idalum: any): Promise<any> {
    return axios.get(this.Url + "/alumnos" + idalum);

  }
  //---- INSERTAR
  // Método para insertar un nuevo alumno
  async CrearAlumno(Dato: any): Promise<any> {

    return new Promise((resolve, reject) => {
      this.http.post(this.Url + "/alumnos", Dato, httpOptions).toPromise()
    });
  }
  //para ver la lista de tipos de documento
  getListTipDoc(): Promise<any> {
    return axios.get(this.Url + "/Universal/2");

  }
  //para ver la lista de Generos
  getListGenero(): Promise<any> {
    return axios.get(this.Url + "/Universal/3");

  }

  //para ver la lista de Nacionalidades
  getListNacionalidad(): Promise<any> {
    return axios.get(this.Url + "/Universal/4");

  }

  //para ver la lista de Discapacidad
  getListDisc(): Promise<any> {
    return axios.get(this.Url + "/Universal/5");

  }

  //-----Modificar
  // Método para modificar un Alumno
  async ActualizarAlumno(Dato: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.http.put(this.Url + "/alumnos", Dato, httpOptions).toPromise()
    });

  }

    //lista todos los catalogos que hay
  getAlumnosOrd(): Promise<any> {
    return axios.get(this.Url + "/alumnos");

  }

  // lista el registro selecionado por ID
  getlAluEdit(Id: any): Promise<any> {
    return axios.get(this.Url + "/alumnos/" + Id);

  }
  //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// SERVICIO CURSOS
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// Get all courses
getCursoTotal(): Promise<any> {
  return axios.get(this.Url + "/cursos");
}

// Get list of all courses for dropdown
getlListCursos(): Promise<any> {
  return axios.get(this.Url + "/cursos");
}

// Get specific course by ID
getlListCursoEsp(idcurso: any): Promise<any> {
  return axios.get(this.Url + "/cursos" + idcurso);
}

// Create new course
async CrearCurso(Dato: any): Promise<any> {
  return new Promise((resolve, reject) => {
    this.http.post(this.Url + "/cursos", Dato, httpOptions).toPromise()
  });
}

// Get list of modalidad types
getListTipoModalidad(): Promise<any> {
  return axios.get(this.Url + "/Universal/6"); // Assuming 6 is the ID for modalidad types
}

// Get list of course areas
getListAreaCurso(): Promise<any> {
  return axios.get(this.Url + "/Universal/7"); // Assuming 7 is the ID for course areas
}

// Get list of level types
getListTipoNivel(): Promise<any> {
  return axios.get(this.Url + "/Universal/8"); // Assuming 8 is the ID for level types
}

// Update course
async ActualizarCurso(Dato: any): Promise<any> {
  return new Promise((resolve, reject) => {
    this.http.put(this.Url + "/cursos", Dato, httpOptions).toPromise()
  });
}

// Get ordered list of courses for editing
getCursosOrd(): Promise<any> {
  return axios.get(this.Url + "/cursos");
}

// Get course by ID for editing
getlCursoEdit(Id: any): Promise<any> {
  return axios.get(this.Url + "/cursos/" + Id);
}
}
