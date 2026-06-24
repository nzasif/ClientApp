import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatTestReferFormComponent } from './dr-pat-test-refer-form.component';

describe('DrPatTestReferFormComponent', () => {
  let component: DrPatTestReferFormComponent;
  let fixture: ComponentFixture<DrPatTestReferFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatTestReferFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatTestReferFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
