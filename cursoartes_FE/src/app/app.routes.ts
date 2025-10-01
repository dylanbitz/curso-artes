import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { CatalogoUniversalComponent } from './catalogo-universal/catalogo-universal.component';
import { AlumnosComponent } from './alumnos/alumnos.component';
import { MenuInicioComponent } from './menu-inicio/menu-inicio.component';
import { AsistenciasComponent } from './asistencias/asistencias.component';
import { ContactosComponent } from './contactos/contactos.component';
import { CursosComponent } from './cursos/cursos.component';
import { DocentesComponent } from './docentes/docentes.component';
import { DocentesXCursoComponent } from './docentes-xcurso/docentes-xcurso.component';
import { NotasComponent } from './notas/notas.component';

export const routes: Routes = [
    { path: '', pathMatch: 'prefix', redirectTo: "MenuInicio" },
    { path: 'App', component: AppComponent },
    { path: 'Universal', component: CatalogoUniversalComponent },
    { path: 'Alumnos', component: AlumnosComponent },
    { path: 'MenuInicio', component: MenuInicioComponent},
    { path: 'Asistencias', component: AsistenciasComponent},
    { path: 'Contactos', component: ContactosComponent},
    { path: 'Cursos', component: CursosComponent},
    { path: 'Docentes', component: DocentesComponent},
    { path: 'DocentesxCursos', component: DocentesXCursoComponent},
    { path: 'Notas', component: NotasComponent}
];