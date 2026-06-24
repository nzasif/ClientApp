import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrReviewsComponent } from './dr-reviews.component';

describe('DrReviewsComponent', () => {
  let component: DrReviewsComponent;
  let fixture: ComponentFixture<DrReviewsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrReviewsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrReviewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
