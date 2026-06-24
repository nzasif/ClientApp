import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrHolidayManageComponent } from './dr-holiday-manage.component';

describe('DrHolidayManageComponent', () => {
  let component: DrHolidayManageComponent;
  let fixture: ComponentFixture<DrHolidayManageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrHolidayManageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrHolidayManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
