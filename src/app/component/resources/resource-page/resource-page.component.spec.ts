import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourcePageComponent } from './resource-page.component';

describe('ResourcePageComponent', () => {
  let component: ResourcePageComponent;
  let fixture: ComponentFixture<ResourcePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourcePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResourcePageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
