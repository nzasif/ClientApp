import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrExplorerComponent } from './dr-explorer.component';

describe('DrExplorerComponent', () => {
  let component: DrExplorerComponent;
  let fixture: ComponentFixture<DrExplorerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrExplorerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrExplorerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
