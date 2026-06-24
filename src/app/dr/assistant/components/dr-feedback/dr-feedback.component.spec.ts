import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrFeedbackComponent } from './dr-feedback.component';

describe('DrFeedbackComponent', () => {
  let component: DrFeedbackComponent;
  let fixture: ComponentFixture<DrFeedbackComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrFeedbackComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrFeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
