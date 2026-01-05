import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Serie } from '../../Modelos/Serie.models';
import { GridSeriesService } from '../../services/grid-series.service';

@Component({
  selector: 'app-grid-series',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './grid-series.component.html',
  styleUrl: './grid-series.component.css'
})
export class GridSeriesComponent implements OnInit{

  poderes: Serie[] = [];
    nuevo: Serie = this.vaciar();
    editando :Serie | null = null;
    paginaActual = 1;
    elementosPorPagina = 5;
    mostrarModal: boolean = false;
  
    constructor (private peliculaService: GridSeriesService){}
      vaciar(): Serie{
        return{
          id_serie: 0,
          nombre: '',
          descripcion: '',
          categoria: '',
          ano: 0,
          episodios: '',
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
      
         abrirModal(poder ?: Serie){
            if(poder){
              this.nuevo = {...poder};
            }else{
              this.nuevo = this.vaciar();
            }
            this.mostrarModal = true;
          }
          editar(poder: Serie){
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
            if(this.nuevo.id_serie ===0){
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
            eliminar(poder: Serie){
              if(confirm('Estas seguro de eliminar a ' + poder.id_serie)){
                this.peliculaService.delete(poder.id_serie).subscribe({
                  next: () => {this.poderes = this.poderes.filter(h=> h.id_serie !== poder.id_serie);
                  alert('Serie eliminada correctamente');
                },
                error: err =>{
                  alert('Ocurrio un error al eliminar la serie');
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
