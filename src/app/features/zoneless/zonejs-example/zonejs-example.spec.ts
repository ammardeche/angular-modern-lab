import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonejsExample } from './zonejs-example';

describe('ZonejsExample', () => {
  let component: ZonejsExample;
  let fixture: ComponentFixture<ZonejsExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZonejsExample]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZonejsExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
