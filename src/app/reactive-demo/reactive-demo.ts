import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';

@Component({
  selector: 'app-reactive-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-demo.html',
  styleUrl: './reactive-demo.css'
})
export class ReactiveDemo {

  enrollmentForm!: FormGroup;

  constructor(private fb: FormBuilder) {

    this.enrollmentForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', Validators.required],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      studentId: ['', Validators.required],
      course: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    });

  }

  onSubmit() {

    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    if (
      this.enrollmentForm.get('password')?.value !==
      this.enrollmentForm.get('confirmPassword')?.value
    ) {
      alert("Passwords do not match!");
      return;
    }

    alert("Reactive Enrollment Successful!");
    console.log(this.enrollmentForm.value);

    this.enrollmentForm.reset();
  }
}
