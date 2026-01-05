import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Peliculas } from '../Modelos/Pelicula.models';

@Injectable({
  providedIn: 'root'
})
export class GridPeliculasService {

    private apiUrlGet = 'https://localhost:44392/api/Netflix/ObtenerPeliculas';
    private apiUrlInsert = 'https://localhost:44392/api/Netflix/Insertar Peliculas';
    private urlUpdate = 'https://localhost:44392/api/Netflix/UpdatePeliculas';
    private urldelete = 'https://localhost:44392/api/Netflix/DeletePelicula';

  constructor(private http: HttpClient) { }

   getAll(): Observable<Peliculas[]> {
    return this.http.get<Peliculas[]>(this.apiUrlGet); 
}

create(pelicula: Peliculas): Observable<Peliculas>{
  return this.http.post<Peliculas>(this.apiUrlInsert, pelicula)
}
update(pelicula: Peliculas): Observable<Peliculas>{
  return this.http.put<Peliculas>(this.urlUpdate, pelicula)
}

delete(id: number): Observable<void>{
  return this.http.delete<void>(`${this.urldelete}/${id}`)
}
}
