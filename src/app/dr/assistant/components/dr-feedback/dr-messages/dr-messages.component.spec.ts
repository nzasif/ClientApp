import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrMessagesComponent } from './dr-messages.component';

describe('DrMessagesComponent', () => {
  let component: DrMessagesComponent;
  let fixture: ComponentFixture<DrMessagesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrMessagesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrMessagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
