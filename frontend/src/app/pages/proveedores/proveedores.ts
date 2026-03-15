import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedorService } from '../../services/proveedor';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores.html',
  styleUrl: './proveedores.css',
})
export class Proveedores implements OnInit {
  proveedores: any[] = [];
  formulario: any = {
    nombre: '',
    contacto: '',
    telefono: '',
    email: '',
    direccion: ''
  };
  editandoId: number | null = null;
  mensaje: string | null = null;

  constructor(private proveedorService: ProveedorService) {}

  ngOnInit() {
    this.obtenerProveedores();
  }

  obtenerProveedores() {
    this.proveedorService.list().subscribe({
      next: (data) => {
        this.proveedores = data;
      },
      error: () => {
        this.mensaje = 'No se pudieron cargar los proveedores';
      }
    });
  }

  iniciarCreacion() {
    this.resetFormulario();
    this.editandoId = null;
  }

  editarProveedor(proveedor: any) {
    this.editandoId = proveedor.id;
    this.formulario = {
      nombre: proveedor.nombre,
      contacto: proveedor.contacto,
      telefono: proveedor.telefono,
      email: proveedor.email,
      direccion: proveedor.direccion
    };
  }

  guardar() {
    if (this.editandoId) {
      this.proveedorService.update(this.editandoId, this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Proveedor actualizado correctamente';
          this.obtenerProveedores();
          this.resetFormulario();
        },
        error: () => {
          this.mensaje = 'Error al actualizar el proveedor';
        }
      });
    } else {
      this.proveedorService.create(this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Proveedor creado correctamente';
          this.obtenerProveedores();
          this.resetFormulario();
        },
        error: () => {
          this.mensaje = 'Error al crear el proveedor';
        }
      });
    }
  }

  eliminar(proveedor: any) {
    if (!confirm(`¿Eliminar proveedor ${proveedor.nombre}?`)) {
      return;
    }

    this.proveedorService.delete(proveedor.id).subscribe({
      next: () => {
        this.mensaje = 'Proveedor eliminado correctamente';
        this.obtenerProveedores();
      },
      error: () => {
        this.mensaje = 'Error al eliminar el proveedor';
      }
    });
  }

  resetFormulario() {
    this.formulario = {
      nombre: '',
      contacto: '',
      telefono: '',
      email: '',
      direccion: ''
    };
    this.editandoId = null;
  }
}
