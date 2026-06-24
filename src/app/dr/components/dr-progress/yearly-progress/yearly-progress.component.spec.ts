import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { YearlyProgressComponent } from './yearly-progress.component';

describe('YearlyProgressComponent', () => {
  let component: YearlyProgressComponent;
  let fixture: ComponentFixture<YearlyProgressComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ YearlyProgressComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(YearlyProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
