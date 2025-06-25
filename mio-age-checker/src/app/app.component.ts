import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Miss Indiana Age Eligibility Checker';
  birthDate: string = '';
  eligibilityDate: string = '2026-06-15'; // Hardcoded date for comparison
  result: string = '';
  showResult: boolean = false;
  isEligible: boolean = false;
  showSeniorYearQuestion: boolean = false;
  isSeniorYear: boolean = false;
  userAge: number = 0;

  checkEligibility() {
    if (!this.birthDate) {
      this.result = 'Please enter your birth date.';
      this.showResult = true;
      this.isEligible = false;
      this.showSeniorYearQuestion = false;
      return;
    }

    const birthDateObj = new Date(this.birthDate);
    const eligibilityDateObj = new Date(this.eligibilityDate);
    
    // Calculate age on the eligibility date
    let age = eligibilityDateObj.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = eligibilityDateObj.getMonth() - birthDateObj.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && eligibilityDateObj.getDate() < birthDateObj.getDate())) {
      age--;
    }

    this.userAge = age;
    this.determineEligibility(age);
  }

  determineEligibility(age: number) {
    this.showSeniorYearQuestion = false;
    
    if (age < 14) {
      this.isEligible = false;
      this.result = `You are ${age} years old on ${this.eligibilityDate}. Unfortunately, you must be at least 14 years old to participate.`;
    } else if (age >= 14 && age <= 17) {
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.eligibilityDate}. You qualify as a Teen Delegate!`;
    } else if (age === 18) {
      this.showSeniorYearQuestion = true;
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.eligibilityDate}. Please indicate if you're in your senior year of high school to determine your delegate category.`;
    } else if (age >= 19 && age <= 27) {
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.eligibilityDate}. You qualify as a Miss Delegate!`;
    } else {
      this.isEligible = false;
      this.result = `You are ${age} years old on ${this.eligibilityDate}. Unfortunately, you must be 27 years old or younger to participate.`;
    }
    
    this.showResult = true;
  }

  selectSeniorYear(isSenior: boolean) {
    this.isSeniorYear = isSenior;
    this.showSeniorYearQuestion = false;
    
    if (isSenior) {
      this.result = `You are ${this.userAge} years old on ${this.eligibilityDate} and in your senior year. You may compete as a Teen Delegate!`;
    } else {
      this.result = `You are ${this.userAge} years old on ${this.eligibilityDate}. You qualify as a Miss Delegate!`;
    }
  }

  reset() {
    this.birthDate = '';
    this.result = '';
    this.showResult = false;
    this.isEligible = false;
    this.showSeniorYearQuestion = false;
    this.isSeniorYear = false;
    this.userAge = 0;
  }
}
