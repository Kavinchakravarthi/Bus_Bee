import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentManagementComponent } from './content-management.component';
import { ContentService } from '../../services/content.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ContentManagementComponent', () => {
  let component: ContentManagementComponent;
  let fixture: ComponentFixture<ContentManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentManagementComponent, HttpClientTestingModule],
      providers: [ContentService]
    }).compileComponents();

    fixture = TestBed.createComponent(ContentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});