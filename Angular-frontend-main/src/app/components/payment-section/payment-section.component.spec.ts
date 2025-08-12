import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaymentSectionComponent } from './payment-section.component';
import { DataService } from '../../admin/services/data.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';

describe('PaymentSectionComponent', () => {
  let component: PaymentSectionComponent;
  let fixture: ComponentFixture<PaymentSectionComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PaymentSectionComponent, 
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [DataService]
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(PaymentSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default booking details if none provided', () => {
    expect(component.bookingDetails).toBeDefined();
    expect(component.bookingDetails.operator).toBeDefined();
    expect(component.bookingDetails.fareDetails.total).toBeDefined();
  });

  it('should format card number correctly', () => {
    component.cardDetails.number = '4111111111111111';
    component.formatCardNumber();
    expect(component.cardDetails.number).toBe('4111 1111 1111 1111');
  });

  it('should format expiry date correctly', () => {
    component.cardDetails.expiry = '1225';
    component.formatExpiry();
    expect(component.cardDetails.expiry).toBe('12/25');
  });
});