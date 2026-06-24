import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrDetailViewerComponent } from './dr-detail-viewer.component';

describe('DrDetailViewerComponent', () => {
  let component: DrDetailViewerComponent;
  let fixture: ComponentFixture<DrDetailViewerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DrDetailViewerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrDetailViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
