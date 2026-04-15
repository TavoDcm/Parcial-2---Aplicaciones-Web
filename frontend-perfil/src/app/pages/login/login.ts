import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginForm: FormGroup;
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      usuarioCorreo: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  iniciarSesion() {
    if (this.loginForm.invalid) {
      this.mensajeError = 'Todos los campos son obligatorios';
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (respuesta) => {
        localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
        this.router.navigate(['/perfil']);
      },
      error: (error) => {
        this.mensajeError = error.error?.mensaje || 'Credenciales incorrectas';
      }
    });
  }
}