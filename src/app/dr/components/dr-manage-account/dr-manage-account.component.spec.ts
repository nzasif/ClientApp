import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrManageAccountComponent } from './dr-manage-account.component';

describe('DrManageAccountComponent', () => {
  let component: DrManageAccountComponent;
  let fixture: ComponentFixture<DrManageAccountComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrManageAccountComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrManageAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
