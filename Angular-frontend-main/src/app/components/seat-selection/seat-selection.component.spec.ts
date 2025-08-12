import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SeatSelectionComponent } from './seat-selection.component';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('SeatSelectionComponent', () => {
  let component: SeatSelectionComponent;
  let fixture: ComponentFixture<SeatSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeatSelectionComponent, RouterTestingModule, HttpClientTestingModule],
      providers: [
        { 
          provide: ActivatedRoute, 
          useValue: {
            params: { subscribe: () => {} },
            queryParams: { subscribe: () => {} }
          } 
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SeatSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});