import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitTestResultComponent } from './submit-test-result.component';

describe('SubmitTestResultComponent', () => {
  let component: SubmitTestResultComponent;
  let fixture: ComponentFixture<SubmitTestResultComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SubmitTestResultComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubmitTestResultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
