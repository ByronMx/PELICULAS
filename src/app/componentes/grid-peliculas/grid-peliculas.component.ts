import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Peliculas } from '../../Modelos/Pelicula.models';
import { GridPeliculasService } from '../../services/grid-peliculas.service';
import { subscribe } from 'diagnostics_channel';


@Component({
  selector: 'app-grid-peliculas',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './grid-peliculas.component.html',
  styleUrl: './grid-peliculas.component.css'
})
export class GridPeliculasComponent implements OnInit{

  poderes: Peliculas[] = [];
  nuevo: Peliculas = this.vaciar();
  editando :Peliculas | null = null;
  paginaActual = 1;
  elementosPorPagina = 5;
  mostrarModal: boolean = false;

  constructor (private peliculaService: GridPeliculasService){}
    vaciar(): Peliculas{
      return{
        id_pelicula: 0,
        nombre: '',
        descripcion: '',
        categoria: '',
        ano: 0,
        duracion: '',
        calificacion: '',
      }
    }

    ngOnInit(): void {
    this.cargar();
  }
  cargar(){
    this.peliculaService.getAll().subscribe(data=>this.poderes=data)
  }
  modalAbierto = false;

   abrirModal(poder ?: Peliculas){
      if(poder){
        this.nuevo = {...poder};
      }else{
        this.nuevo = this.vaciar();
      }
      this.mostrarModal = true;
    }
    editar(poder: Peliculas){
      this.nuevo = {...poder};
      this.mostrarModal = true ;
    }
  
    cerrarModal(){
      this.mostrarModal = false;
    }
  
    cancelar(){
      this.nuevo = this.vaciar();
    }
  
    guardar(){
      if(this.nuevo.id_pelicula ===0){
        this.peliculaService.create(this.nuevo).subscribe(() =>{
          this.cargar();
          this.cerrarModal();
        });
      }else{
        this.peliculaService.update(this.nuevo).subscribe(()=>{
          this.cargar();
          this.cerrarModal();
        })
      }
    }

    //eliminar
      eliminar(poder: Peliculas){
        if(confirm('Estas seguro de eliminar a ' + poder.id_pelicula)){
          this.peliculaService.delete(poder.id_pelicula).subscribe({
            next: () => {this.poderes = this.poderes.filter(h=> h.id_pelicula !== poder.id_pelicula);
            alert('Pelicula eliminada correctamente');
          },
          error: err =>{
            alert('Ocurrio un error al eliminar la pelicula');
          }
        }) 
        }
      }
   get totalPaginas(){
    return Math.ceil(this.poderes.length / this.elementosPorPagina);
  }
  get poderesPaginados(){
    const inicio = (this.paginaActual - 1) * this.elementosPorPagina;
    return this.poderes.slice(inicio , inicio + this.elementosPorPagina);
  }

  paginaAnterior(){
    if(this.paginaActual >1) this.paginaActual --;
  }

  paginaSiguiente(){
    if(this.paginaActual < this.totalPaginas) this.paginaActual++;
  }


}
