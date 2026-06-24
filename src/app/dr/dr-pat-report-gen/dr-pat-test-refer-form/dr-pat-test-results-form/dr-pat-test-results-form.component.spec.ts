import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatTestResultsFormComponent } from './dr-pat-test-results-form.component';

describe('DrPatTestResultsFormComponent', () => {
  let component: DrPatTestResultsFormComponent;
  let fixture: ComponentFixture<DrPatTestResultsFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatTestResultsFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatTestResultsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
