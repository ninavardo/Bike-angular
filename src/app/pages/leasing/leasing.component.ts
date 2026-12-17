import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Bike } from '../../models/bike';
import { BikeService } from '../../services/bike.service';
import { HoverZoomDirective } from '../../directives/hover-zoom.directive';
import { FocusBorderDirective } from '../../directives/focus-border.directive';

@Component({
  selector: 'app-leasing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HoverZoomDirective, FocusBorderDirective],
  templateUrl: './leasing.component.html',
  styleUrl: './leasing.component.css'
})
export class LeasingComponent implements OnInit {
  contactForm: FormGroup;
  formSent = false;
  openQuestion = 0;
  electricBikes: Bike[] = [];

  companySizes = ['1-10 employees', '11-50 employees', '51-200 employees', '200+ employees'];

  steps = [
    {
      title: 'Register your company',
      text: 'Fill in our registration form with your company details. After your registration, our leasing partner will do a credit check. You will hear whether your application has been approved within 24 hours.'
    },
    {
      title: 'Determine the requirements',
      text: 'You get access to the digital platform. Set the requirements for your employees and share the registration link.'
    },
    {
      title: 'Ride your bike!',
      text: 'Let us go! Your employees can choose their bikes and they will be delivered straight to their homes.'
    },
    {
      title: 'Administration',
      text: 'Everything in one place. The digital platform gives you an easy overview of all the information for your payroll.'
    }
  ];

  reviews = [
    { text: 'One of the best e-bikes available at any price and far and away my favourite ride of the year.', name: 'The Verge' },
    { text: 'This second-generation Ace is a superhero amongst urban e-bikes... 9/10.', name: 'BRIGHT.nl' },
    { text: 'The timeless, chic design and stunning craftsmanship make them the perfect way to get around the city.', name: 'VOGUE' }
  ];

  questions = [
    {
      question: 'What about the paperwork?',
      answer: 'The bicycle plan is set up so that there will be no administrative work on your part as the employer. You can use a free online platform that has been created by our leasing partner. This provides you with a simple overview of your business and your employees, allowing you to arrange everything.'
    },
    {
      question: 'How does it work with an employee who retires early?',
      answer: 'If an employee leaves early, the lease contract can be transferred or ended. Our leasing partner will help you arrange this through the online platform.'
    },
    {
      question: 'What does a Veloretti Bike Plan cost for an employer?',
      answer: 'Nothing. The plan is free for the employer. The employee pays the lease costs and you decide whether you want to contribute to the costs.'
    },
    {
      question: 'How is the insurance & maintenance arranged when leasing a Veloretti bike?',
      answer: 'The lease includes an all-in service package with insurance against damage and theft, maintenance and roadside assistance.'
    },
    {
      question: 'What are the legal requirements for the Veloretti bicycle plan?',
      answer: 'The bike plan is independent of the WKR. Your leasing partner can explain the details for your company.'
    }
  ];

  constructor(private fb: FormBuilder, private bikeService: BikeService) {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9+ ]{7,15}$')]],
      companyName: ['', Validators.required],
      companySize: ['', Validators.required],
      numberOfBikes: ['', [Validators.required, Validators.min(1)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    this.electricBikes = this.bikeService.getBikesByCategory('electric');
  }

  get f() {
    return this.contactForm.controls;
  }

  toggleQuestion(index: number) {
    if (this.openQuestion === index) {
      this.openQuestion = -1;
    } else {
      this.openQuestion = index;
    }
  }

  sendRequest() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    console.log(this.contactForm.value);
    this.formSent = true;
    this.contactForm.reset({ companySize: '' });
  }
}
