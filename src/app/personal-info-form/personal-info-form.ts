import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Input } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ViewChild } from '@angular/core';



@Component({
  selector: 'app-personal-info-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './personal-info-form.html',
  styleUrl: './personal-info-form.css',
})
export class PersonalInfoForm {
  @ViewChild('formRef') form!: NgForm;
  @Input() isMetric: boolean = true;

  name = "";
  gender = "";
  height: number | null = null;
  weight: number | null = null;
  activity = "";
  age: number | null = null;

  calories = 0

  resetForm() {
  this.name = '';
  this.gender = '';
  this.weight = null;
  this.height = null;
  this.activity = '';
  this.age = null;

  this.form.resetForm({
    gender: this.gender,
    activity: this.activity
  });
}

  isValid(): boolean {
  return (
    !!this.name &&
    !!this.gender &&
    !!this.weight &&
    !!this.height &&
    !!this.age &&
    !!this.activity
  );
}

}


