import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { error } from 'console';
import { Observable, map,catchError, of } from 'rxjs';

export interface SERIES{
  id_serie: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  ano: number;
  episodios: string;
  calificacion: string;
}
@Injectable({
  providedIn: 'root'
})
export class SeriesService {
 private apiUrl= 'https://localhost:44392/api/Netflix/ObtenerSeries';


  constructor(private http:HttpClient) { }

  ObtenerSeries(): Observable<SERIES[]>{
return this.http.get<SERIES[]>(this.apiUrl,{observe: 'response'}).pipe(
map(resp => resp.body || []),
catchError(error => {
  console.error('error al obtener datos de las series', error);
  return of([])
})
)
}
}
