import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitXrayResultComponent } from './submit-xray-result.component';

describe('SubmitXrayResultComponent', () => {
  let component: SubmitXrayResultComponent;
  let fixture: ComponentFixture<SubmitXrayResultComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SubmitXrayResultComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubmitXrayResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
