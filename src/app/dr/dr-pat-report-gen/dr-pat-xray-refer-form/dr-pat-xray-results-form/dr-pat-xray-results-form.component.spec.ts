import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatXrayResultsFormComponent } from './dr-pat-xray-results-form.component';

describe('DrPatXrayResultsFormComponent', () => {
  let component: DrPatXrayResultsFormComponent;
  let fixture: ComponentFixture<DrPatXrayResultsFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatXrayResultsFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatXrayResultsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
