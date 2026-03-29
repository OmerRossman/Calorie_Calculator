import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalorieForm } from './calorie-form';

describe('CalorieForm', () => {
  let component: CalorieForm;
  let fixture: ComponentFixture<CalorieForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalorieForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CalorieForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
