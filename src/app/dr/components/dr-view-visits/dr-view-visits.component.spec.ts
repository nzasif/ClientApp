import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrViewVisitsComponent } from './dr-view-visits.component';

describe('DrViewVisitsComponent', () => {
  let component: DrViewVisitsComponent;
  let fixture: ComponentFixture<DrViewVisitsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrViewVisitsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrViewVisitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
