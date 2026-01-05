import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SERIES, SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series',
  imports: [CommonModule],
  templateUrl: './series.component.html',
  styleUrl: './series.component.css'
})
export class SeriesComponent implements OnInit {
  serie: SERIES[]=[];

  constructor(private servicio: SeriesService){}

  ngOnInit(): void{
    this.servicio.ObtenerSeries().subscribe({
      next: (data)=> this.serie = data,
      error: (error: any)=> console.error('Error al obtener la data',error)
    });
    console.log(this.serie);
  }
}
