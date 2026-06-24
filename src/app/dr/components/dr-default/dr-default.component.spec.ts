import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrDefaultComponent } from './dr-default.component';

describe('DrDefaultComponent', () => {
  let component: DrDefaultComponent;
  let fixture: ComponentFixture<DrDefaultComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrDefaultComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrDefaultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
