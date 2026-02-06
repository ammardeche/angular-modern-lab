import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BahviorSubject } from './bahvior-subject';

describe('BahviorSubject', () => {
  let component: BahviorSubject;
  let fixture: ComponentFixture<BahviorSubject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BahviorSubject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BahviorSubject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
