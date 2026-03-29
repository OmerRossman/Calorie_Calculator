import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-goals-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './goals-form.html',
  styleUrl: './goals-form.css',
})
export class GoalsForm {
  @ViewChild('formRef') form!: NgForm;
  @Input() isMetric: boolean = true;

  goalType = 'weekly';

  weightPerWeek: number | null = null;

  targetWeight: number | null = null;
  targetDate = '';


  resetForm() {
  this.goalType = 'weekly';
  this.weightPerWeek = null;
  this.targetWeight = null;
  this.targetDate = "";

  this.form.resetForm({
    goalType: this.goalType
  });
}

  isValid(): boolean {
  if (this.goalType === 'weekly') {
    return !!this.weightPerWeek;
  }

  if (this.goalType === 'target') {
    return !!this.targetWeight && !!this.targetDate;
  }

  return false;
}
}
