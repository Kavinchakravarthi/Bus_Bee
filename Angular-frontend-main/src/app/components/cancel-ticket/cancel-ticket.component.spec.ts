import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CancelTicketComponent } from './cancel-ticket.component';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

describe('CancelTicketComponent', () => {
  let component: CancelTicketComponent;
  let fixture: ComponentFixture<CancelTicketComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CancelTicketComponent,
        HttpClientTestingModule,
        RouterTestingModule
      ],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            // Mock paramMap as an observable
            paramMap: of(convertToParamMap({ id: 'test123' })),
            // Include other route properties if needed
            queryParamMap: of(convertToParamMap({})),
            params: of({ id: 'test123' }),
            queryParams: of({}),
            snapshot: {
              paramMap: convertToParamMap({ id: 'test123' }),
              queryParamMap: convertToParamMap({}),
              params: { id: 'test123' },
              queryParams: {}
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CancelTicketComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize ticketId from route param', () => {
    expect(component.ticketId).toBe('test123');
  });
});