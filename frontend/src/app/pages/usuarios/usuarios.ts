import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})
export class Usuarios implements OnInit {
  usuarios: any[] = [];
  formulario: any = { nombre: '', email: '', password: '', rol: 'empleado' };
  mensaje: string | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit() {
    this.obtenerUsuarios();
  }

  obtenerUsuarios() {
    this.usuarioService.list().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: () => {
        this.mensaje = 'No se pudieron cargar los usuarios';
      }
    });
  }

  crearUsuario() {
    this.usuarioService.create(this.formulario).subscribe({
      next: () => {
        this.mensaje = 'Usuario creado correctamente';
        this.obtenerUsuarios();
        this.resetFormulario();
      },
      error: (err) => {
        this.mensaje = err?.error?.mensaje || 'Error al crear usuario';
      }
    });
  }

  toggleActivo(usuario: any) {
    this.usuarioService.setActive(usuario.id, !usuario.activo).subscribe({
      next: () => {
        this.mensaje = `Usuario ${usuario.activo ? 'deshabilitado' : 'habilitado'} correctamente`;
        this.obtenerUsuarios();
      },
      error: () => {
        this.mensaje = 'Error al cambiar estado del usuario';
      }
    });
  }

  resetFormulario() {
    this.formulario = { nombre: '', email: '', password: '', rol: 'empleado' };
  }
}
