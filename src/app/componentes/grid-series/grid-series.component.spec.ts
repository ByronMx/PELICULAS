import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridSeriesComponent } from './grid-series.component';

describe('GridSeriesComponent', () => {
  let component: GridSeriesComponent;
  let fixture: ComponentFixture<GridSeriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GridSeriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridSeriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
