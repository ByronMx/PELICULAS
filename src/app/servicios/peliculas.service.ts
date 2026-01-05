import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { error } from 'console';
import { Observable, map,catchError, of } from 'rxjs';



export interface Peliculas{
  id_pelicula: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  ano: number;
  duracion: string;
  calificacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {

 private apiUrl= 'https://localhost:44392/api/Netflix/ObtenerPeliculas';


  constructor(private http:HttpClient) { }

  ObtenerPeliculas(): Observable<Peliculas[]>{
return this.http.get<Peliculas[]>(this.apiUrl,{observe: 'response'}).pipe(
map(resp => resp.body || []),
catchError(error => {
  console.error('error al obtener datos de las peliculas', error);
  return of([])
})
)
}
}
