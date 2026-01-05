import { TestBed } from '@angular/core/testing';

import { GridSeriesService } from './grid-series.service';

describe('GridSeriesService', () => {
  let service: GridSeriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GridSeriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
