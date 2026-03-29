import { Component, viewChild } from '@angular/core';
import { PersonalInfoForm } from '../personal-info-form/personal-info-form';
import { GoalsForm } from '../goals-form/goals-form';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-calorie-form',
  imports: [PersonalInfoForm,GoalsForm],
  templateUrl: './calorie-form.html',
  styleUrl: './calorie-form.css',
})
export class CalorieForm {
  @ViewChild(PersonalInfoForm) personalInfo!: PersonalInfoForm;
  @ViewChild(GoalsForm) goals!: GoalsForm;

  isFormValid(): boolean {
  return this.personalInfo?.isValid() && this.goals?.isValid();
}

isMetric = true;

toggleUnit() {
  this.isMetric = !this.isMetric;
}



submitForm() {
  const p = this.personalInfo;

  // Guard clause (extra safety)
  if (
    p.weight == null ||
    p.height == null ||
    p.age == null ||
    !p.gender ||
    !p.activity
  ) {
    return;
  }

  // Safe non-null values
  let weight = p.weight;
  let height = p.height;
  const age = p.age;
  const gender = p.gender;
  const activity = p.activity;

  // Handle unit toggle
  if (!this.isMetric) {
    // Convert imperial → metric for calculation only
    weight = weight * 0.453592;  // lbs → kg
    height = height * 2.54;       // inches → cm
  }

  // BMR calculation
  let bmr = 0;

  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity multiplier
  const activityMap: any = {
    none: 1.2,
    light: 1.375,
    medium: 1.55,
    high: 1.725
  };

  const tdee = bmr * activityMap[activity];

  console.log('Daily Calories:', Math.round(tdee));
}

resetForm() {
  this.personalInfo.resetForm();
  this.goals.resetForm();
}
}
