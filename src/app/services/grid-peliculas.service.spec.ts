import { TestBed } from '@angular/core/testing';

import { GridPeliculasService } from './grid-peliculas.service';

describe('GridPeliculasService', () => {
  let service: GridPeliculasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GridPeliculasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
