import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PerfilService } from '../../services/perfil';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {
  perfilForm: FormGroup;
  mensaje = '';
  idUsuario: number = 0;
  modoEdicion = false;

  constructor(
    private fb: FormBuilder,
    private perfilService: PerfilService
  ) {
    this.perfilForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      edad: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]]
    });
  }

  ngOnInit(): void {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      this.idUsuario = usuario.id_usuario;

      this.perfilService.obtenerPerfil(this.idUsuario).subscribe({
        next: (data) => {
          this.perfilForm.patchValue(data);
          this.modoEdicion = true;
        },
        error: () => {
          this.modoEdicion = false;
        }
      });
    }
  }

  guardarPerfil() {
    if (this.perfilForm.invalid) {
      this.mensaje = 'Revisa los campos del formulario';
      return;
    }

    const datos = {
      id_usuario: this.idUsuario,
      ...this.perfilForm.value
    };

    if (this.modoEdicion) {
      this.perfilService.actualizarPerfil(datos).subscribe({
        next: () => {
          this.mensaje = 'Perfil actualizado correctamente';
        },
        error: () => {
          this.mensaje = 'Error al actualizar perfil';
        }
      });
    } else {
      this.perfilService.crearPerfil(datos).subscribe({
        next: () => {
          this.mensaje = 'Perfil creado correctamente';
          this.modoEdicion = true;
        },
        error: () => {
          this.mensaje = 'Error al crear perfil';
        }
      });
    }
  }
}