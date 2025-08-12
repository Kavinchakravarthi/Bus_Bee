import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BusManagementComponent } from './bus-management.component';
import { DataService } from '../../services/data.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('BusManagementComponent', () => {
  let component: BusManagementComponent;
  let fixture: ComponentFixture<BusManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusManagementComponent, HttpClientTestingModule],
      providers: [DataService]
    }).compileComponents();

    fixture = TestBed.createComponent(BusManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});