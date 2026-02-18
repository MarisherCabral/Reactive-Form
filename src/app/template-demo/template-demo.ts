import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-demo.html',
  styleUrls: ['./template-demo.css']
})
export class TemplateDemo {

  username: string = '';
  email: string = '';
  password: string = '';
  course: string = '';
  gender: string = '';
  status: string = '';
  comments: string = '';
  phone: string = '';
  dob: string = '';
  agreeTerms: boolean = false;

  onSubmit(form: NgForm) {
    if (form.invalid) {
      alert('Please fill out all required fields correctly!');
      return;
    }

    console.log('Template Form Data:', {
      username: this.username,
      email: this.email,
      password: this.password,
      course: this.course,
      gender: this.gender,
      status: this.status,
      comments: this.comments,
      phone: this.phone,
      dob: this.dob,
      agreeTerms: this.agreeTerms
    });

    alert('Template-Driven Enrollment Successful!');
    form.resetForm();
  }
}
