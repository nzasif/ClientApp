import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterationConfirmedComponent } from './registeration-confirmed.component';

describe('RegisterationConfirmedComponent', () => {
  let component: RegisterationConfirmedComponent;
  let fixture: ComponentFixture<RegisterationConfirmedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RegisterationConfirmedComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterationConfirmedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
