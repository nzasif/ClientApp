import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatReportComponent } from './dr-pat-report.component';

describe('DrPatReportComponent', () => {
  let component: DrPatReportComponent;
  let fixture: ComponentFixture<DrPatReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
