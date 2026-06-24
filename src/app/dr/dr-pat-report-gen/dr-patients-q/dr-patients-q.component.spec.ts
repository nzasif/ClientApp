import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatientsQComponent } from './dr-patients-q.component';

describe('DrPatientsQComponent', () => {
  let component: DrPatientsQComponent;
  let fixture: ComponentFixture<DrPatientsQComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatientsQComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatientsQComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
