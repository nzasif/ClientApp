import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrReplyComponent } from './dr-reply.component';

describe('DrReplyComponent', () => {
  let component: DrReplyComponent;
  let fixture: ComponentFixture<DrReplyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrReplyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrReplyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
