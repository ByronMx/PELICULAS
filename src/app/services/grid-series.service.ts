import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Serie } from '../Modelos/Serie.models';

@Injectable({
  providedIn: 'root'
})
export class GridSeriesService {

    private apiUrlGet = 'https://localhost:44392/api/Netflix/ObtenerSeries';
    private apiUrlInsert = 'https://localhost:44392/api/Netflix/Insertar Series';
    private urlUpdate = 'https://localhost:44392/api/Netflix/UpdateSeries';
    private urldelete = 'https://localhost:44392/api/Netflix/DeleteSeries';

  constructor(private http: HttpClient) { }

   getAll(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.apiUrlGet); 
}
create(serie: Serie): Observable<Serie>{
  return this.http.post<Serie>(this.apiUrlInsert, serie)
}
update(serie: Serie): Observable<Serie>{
  return this.http.put<Serie>(this.urlUpdate, serie)
}

delete(id: number): Observable<void>{
  return this.http.delete<void>(`${this.urldelete}/${id}`)
}
}
