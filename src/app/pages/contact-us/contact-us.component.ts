import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      console.log('Form submitted:', this.formData);
      // You can integrate with a backend service here
      this.sendEmail(this.formData);
      this.submitted = true;
      this.resetForm();
      setTimeout(() => {
        this.submitted = false;
      }, 3000);
    }
  }
  sendEmail(Maildetails: any) {
    this.formData.email = 'info@superframes.in' ;
    const subject = Maildetails.subject || 'Contact Us Inquiry';
    const body = `${Maildetails.message}`;

    // Better to use encodeURIComponent for safety
    const mailtoLink = `mailto:info@superframes.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  }

  resetForm() {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }
}
