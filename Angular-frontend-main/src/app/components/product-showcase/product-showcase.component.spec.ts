import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrollShowcaseComponent } from './product-showcase.component';


describe('ProductShowcaseComponent', () => {
  let component: ScrollShowcaseComponent;
  let fixture: ComponentFixture<ScrollShowcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollShowcaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrollShowcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
