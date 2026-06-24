import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrAsideComponent } from './dr-aside.component';

describe('DrAsideComponent', () => {
  let component: DrAsideComponent;
  let fixture: ComponentFixture<DrAsideComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrAsideComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrAsideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
