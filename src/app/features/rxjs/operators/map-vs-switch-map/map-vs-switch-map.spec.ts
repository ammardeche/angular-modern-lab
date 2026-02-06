import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapVsSwitchMap } from './map-vs-switch-map';

describe('MapVsSwitchMap', () => {
  let component: MapVsSwitchMap;
  let fixture: ComponentFixture<MapVsSwitchMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapVsSwitchMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapVsSwitchMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
