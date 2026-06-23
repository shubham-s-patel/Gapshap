import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GapshapBox } from './gapshap-box';

describe('GapshapBox', () => {
  let component: GapshapBox;
  let fixture: ComponentFixture<GapshapBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GapshapBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GapshapBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
