import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  contactFormData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;
  isLoading = false;

  // TUS NUEVOS IDs DE EMAILJS
  private serviceID = 'service_17h99rm';
  private templateID = 'template_cav8nco';
  private userID = 'HTogwmxejIFRr2ols'; // TU NUEVA PUBLIC KEY

  contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      content: '04perezmario@gmail.com',
      link: 'mailto:04perezmario@gmail.com'
    },
    {
      icon: 'fas fa-phone',
      title: 'Teléfono',
      content: '+34 612 345 678',
      link: 'tel:+34612345678'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Ubicación',
      content: 'Barcelona, España',
      link: '#'
    },
    {
      icon: 'fas fa-calendar',
      title: 'Disponibilidad',
      content: 'Abierto a oportunidades',
      link: '#'
    }
  ];

  socialLinks = [
    { icon: 'fab fa-linkedin', url: 'https://www.linkedin.com/in/mario-pérez-a4502927b', label: 'LinkedIn' },
    { icon: 'fab fa-github', url: 'https://github.com/04perezmario44', label: 'GitHub' },
    { icon: 'fab fa-instagram', url: 'https://www.instagram.com/mario.przzz', label: 'Instagram' }
  ];

  async onSubmit() {
    if (!this.contactFormData.name || !this.contactFormData.email ||
      !this.contactFormData.subject || !this.contactFormData.message) {
      alert('Por favor, completa todos los campos obligatorios.');
      return;
    }

    this.isLoading = true;

    try {
      console.log('Enviando email con EmailJS...');

      const response = await emailjs.send(
        this.serviceID,
        this.templateID,
        {
          from_name: this.contactFormData.name,
          from_email: this.contactFormData.email,
          subject: this.contactFormData.subject,
          message: this.contactFormData.message,
          to_email: '04perezmario@gmail.com',
          time: new Date().toLocaleString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })
        },
        this.userID
      );

      console.log('✅ Email enviado exitosamente:', response);

      this.submitted = true;
      this.contactFormData = { name: '', email: '', subject: '', message: '' };

      setTimeout(() => {
        this.submitted = false;
      }, 5000);

    } catch (error: unknown) {
      console.error('❌ Error enviando email:', error);

      // Verificar si es un error de EmailJS (que tiene propiedad text)
      if (typeof error === 'object' && error !== null && 'text' in error) {
        const emailjsError = error as { text?: string };
        if (emailjsError.text?.includes('Public Key')) {
          alert('Error de configuración. Por favor, verifica las claves de EmailJS.');
        } else {
          alert('Error al enviar el mensaje. Por favor, inténtalo de nuevo o contáctame directamente por email.');
        }
      } else {
        // Para otros tipos de errores
        alert('Error al enviar el mensaje. Por favor, inténtalo de nuevo o contáctame directamente por email.');
      }
    } finally {
      this.isLoading = false;
    }
  }
}