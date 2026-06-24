import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ResetLocalStorageComponent } from './reset-local-storage.component';

describe('ResetLocalStorageComponent', () => {
  let component: ResetLocalStorageComponent;
  let fixture: ComponentFixture<ResetLocalStorageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ResetLocalStorageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ResetLocalStorageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
