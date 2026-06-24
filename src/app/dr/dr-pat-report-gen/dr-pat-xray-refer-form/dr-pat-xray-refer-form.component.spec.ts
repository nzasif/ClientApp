import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatXrayReferFormComponent } from './dr-pat-xray-refer-form.component';

describe('DrPatXrayReferFormComponent', () => {
  let component: DrPatXrayReferFormComponent;
  let fixture: ComponentFixture<DrPatXrayReferFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatXrayReferFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatXrayReferFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
