import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatReportGenComponent } from './dr-pat-report-gen.component';

describe('DrPatReportGenComponent', () => {
  let component: DrPatReportGenComponent;
  let fixture: ComponentFixture<DrPatReportGenComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatReportGenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatReportGenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
