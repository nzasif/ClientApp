import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UDefaultComponent } from './u-default.component';

describe('UDefaultComponent', () => {
  let component: UDefaultComponent;
  let fixture: ComponentFixture<UDefaultComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UDefaultComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UDefaultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
