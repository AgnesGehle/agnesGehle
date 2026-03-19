import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillFilter } from './skill-filter';

describe('SkillFilter', () => {
  let component: SkillFilter;
  let fixture: ComponentFixture<SkillFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
