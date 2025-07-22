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
  eligibilityDate: Date =  new Date('2026-09-01T23:59:59Z'); // Hardcoded date for comparison
  result: string = '';
  showResult: boolean = false;
  isEligible: boolean = false;
  showDelegateChoice: boolean = false;
  userAge: number = 0;

  dateString: string = '';


  constructor(){
    // format the date into MM/dd/yyyy format
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: '2-digit', day: '2-digit' };
    this.eligibilityDate = new Date(this.eligibilityDate.toLocaleDateString('en-US', options));
    this.eligibilityDate.setHours(23, 59, 59, 999); // Set to end of the day
    this.dateString = this.eligibilityDate.toLocaleDateString('en-US', options);
  }

  checkEligibility() {
    if (!this.birthDate) {
      this.result = 'Please enter your birth date.';
      this.showResult = true;
      this.isEligible = false;
      this.showDelegateChoice = false;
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
    this.showDelegateChoice = false;
    
    if (age < 14) {
      this.isEligible = false;
      this.result = `You are ${age} years old on ${this.dateString}. Unfortunately, you must be at least 14 years old to participate.`;
    } else if (age >= 14 && age <= 17) {
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.dateString}. You qualify as a Teen Delegate!`;
    } else if (age === 18) {
      this.showDelegateChoice = true;
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.dateString}. You may compete as either a Teen Delegate or Miss Delegate. Please note: whichever category you choose will be in effect for the entire year and cannot be changed.`;
    } else if (age >= 19 && age <= 28) {
      this.isEligible = true;
      this.result = `You are ${age} years old on ${this.dateString}. You qualify as a Miss Delegate!`;
    } else {
      this.isEligible = false;
      this.result = `You are ${age} years old on ${this.dateString}. Unfortunately, you must be 28 years old or younger to participate.`;
    }
    
    this.showResult = true;
  }

  selectDelegateCategory(isTeen: boolean) {
    this.showDelegateChoice = false;
    
    if (isTeen) {
      this.result = `You are ${this.userAge} years old on ${this.eligibilityDate}. You have chosen to compete as a Teen Delegate! This choice is valid for the entire year.`;
    } else {
      this.result = `You are ${this.userAge} years old on ${this.eligibilityDate}. You have chosen to compete as a Miss Delegate! This choice is valid for the entire year.`;
    }
  }

  reset() {
    this.birthDate = '';
    this.result = '';
    this.showResult = false;
    this.isEligible = false;
    this.showDelegateChoice = false;
    this.userAge = 0;
  }
}
