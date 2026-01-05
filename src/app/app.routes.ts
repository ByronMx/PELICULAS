import { Routes } from '@angular/router';
import { MenuComponent } from './componentes/menu/menu.component';
import { PeliculasComponent } from './componentes/peliculas/peliculas.component';
import { SeriesComponent } from './componentes/series/series.component';
import { GridPeliculasComponent } from './componentes/grid-peliculas/grid-peliculas.component';
import { GridSeriesComponent } from './componentes/grid-series/grid-series.component';

export const routes: Routes = [
{path:'', component: MenuComponent},
{path:'Peliculas', component: PeliculasComponent},
{path:'Series', component: SeriesComponent},
{path:'grid-peliculas', component: GridPeliculasComponent},
{path:'grid-series', component: GridSeriesComponent}
];
