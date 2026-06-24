import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatHistoryComponent } from './dr-pat-history.component';

describe('DrPatHistoryComponent', () => {
  let component: DrPatHistoryComponent;
  let fixture: ComponentFixture<DrPatHistoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatHistoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
