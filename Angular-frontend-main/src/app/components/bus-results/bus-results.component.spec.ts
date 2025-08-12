import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BusResultsComponent } from './bus-results.component';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('BusResultsComponent', () => {
  let component: BusResultsComponent;
  let fixture: ComponentFixture<BusResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusResultsComponent, RouterTestingModule, HttpClientTestingModule],
      providers: [
        { provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BusResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});