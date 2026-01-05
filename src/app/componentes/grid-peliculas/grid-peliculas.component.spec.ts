import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridPeliculasComponent } from './grid-peliculas.component';

describe('GridPeliculasComponent', () => {
  let component: GridPeliculasComponent;
  let fixture: ComponentFixture<GridPeliculasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridPeliculasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridPeliculasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
