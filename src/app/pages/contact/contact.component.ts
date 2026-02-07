import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  isSending = false;

  formData = {
    name: '',
    email: '',
    message: '',
    type: ''
  };

  constructor(private snackBar: MatSnackBar) {
    emailjs.init('1KqkcO-_gglCNOmba');
  }

  sendEmail() {
    this.isSending = true;

    emailjs.send(
      'service_hf6qlbe',
      'template_sgagzwt',
      this.formData
    ).then(() => {
      return emailjs.send(
        'service_hf6qlbe',
        'template_20fq2cd',
        this.formData
      );
    }).then(() => {

      this.snackBar.open(
        'Message sent successfully!',
        'Close',
        {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        }
      );

      this.formData = { name: '', email: '', message: '', type: '' };
      this.isSending = false;

    }).catch(() => {
      this.snackBar.open(
        'Failed to send message. Please try again.',
        'Close',
        {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        }
      );
      this.isSending = false;
    });
  }
}
