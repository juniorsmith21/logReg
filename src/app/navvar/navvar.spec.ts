import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Navvar } from './navvar';

describe('Navvar', () => {
  let component: Navvar;
  let fixture: ComponentFixture<Navvar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navvar],
    }).compileComponents();

    fixture = TestBed.createComponent(Navvar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
