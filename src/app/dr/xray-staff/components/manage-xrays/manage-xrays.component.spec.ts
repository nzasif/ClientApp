import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageXraysComponent } from './manage-xrays.component';

describe('ManageXraysComponent', () => {
  let component: ManageXraysComponent;
  let fixture: ComponentFixture<ManageXraysComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ManageXraysComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageXraysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
