import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailVarificationnFailedComponent } from './email-varificationn-failed.component';

describe('EmailVarificationnFailedComponent', () => {
  let component: EmailVarificationnFailedComponent;
  let fixture: ComponentFixture<EmailVarificationnFailedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EmailVarificationnFailedComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EmailVarificationnFailedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
