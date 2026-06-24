import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PracTimeManageComponent } from './prac-time-manage.component';

describe('PracTimeManageComponent', () => {
  let component: PracTimeManageComponent;
  let fixture: ComponentFixture<PracTimeManageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PracTimeManageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PracTimeManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
