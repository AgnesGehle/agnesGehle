import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pergola } from './pergola';

describe('Pergola', () => {
  let component: Pergola;
  let fixture: ComponentFixture<Pergola>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pergola]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pergola);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
