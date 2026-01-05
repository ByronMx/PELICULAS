import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Peliculas, PeliculasService } from '../../servicios/peliculas.service';

@Component({
  selector: 'app-peliculas',
  imports: [CommonModule],
  templateUrl: './peliculas.component.html',
  styleUrl: './peliculas.component.css'
})
export class PeliculasComponent implements OnInit {
  pelicula: Peliculas[]=[];

  constructor(private servicio: PeliculasService){}

  ngOnInit(): void{
    this.servicio.ObtenerPeliculas().subscribe({
      next: (data)=> this.pelicula = data,
      error: (error: any)=> console.error('Error al obtener la data',error)
    });
    console.log(this.pelicula);
  }

}
