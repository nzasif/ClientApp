import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrPatDrugsFormComponent } from './dr-pat-drugs-form.component';

describe('DrPatDrugsFormComponent', () => {
  let component: DrPatDrugsFormComponent;
  let fixture: ComponentFixture<DrPatDrugsFormComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrPatDrugsFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrPatDrugsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
