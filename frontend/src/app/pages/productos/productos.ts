import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  productos: any[] = [];
  formulario: any = {
    codigo: '',
    nombre: '',
    descripcion: '',
    precio: 0,
    stock_minimo: 0,
    stock_actual: 0,
    categoria_id: null,
    imagen: ''
  };
  editandoId: number | null = null;
  mensaje: string | null = null;

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.obtenerProductos();
  }

  obtenerProductos() {
    this.productoService.list().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: () => {
        this.mensaje = 'No se pudieron cargar los productos';
      }
    });
  }

  iniciarCreacion() {
    this.resetFormulario();
    this.editandoId = null;
  }

  editarProducto(producto: any) {
    this.editandoId = producto.id;
    this.formulario = {
      codigo: producto.codigo,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock_minimo: producto.stock_minimo,
      stock_actual: producto.stock_actual,
      categoria_id: producto.categoria_id,
      imagen: producto.imagen
    };
  }

  guardar() {
    if (this.editandoId) {
      this.productoService.update(this.editandoId, this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Producto actualizado correctamente';
          this.obtenerProductos();
          this.resetFormulario();
        },
        error: () => {
          this.mensaje = 'Error al actualizar el producto';
        }
      });
    } else {
      this.productoService.create(this.formulario).subscribe({
        next: () => {
          this.mensaje = 'Producto creado correctamente';
          this.obtenerProductos();
          this.resetFormulario();
        },
        error: () => {
          this.mensaje = 'Error al crear el producto';
        }
      });
    }
  }

  eliminar(producto: any) {
    if (!confirm(`¿Eliminar producto ${producto.nombre}?`)) {
      return;
    }

    this.productoService.delete(producto.id).subscribe({
      next: () => {
        this.mensaje = 'Producto eliminado correctamente';
        this.obtenerProductos();
      },
      error: () => {
        this.mensaje = 'Error al eliminar el producto';
      }
    });
  }

  resetFormulario() {
    this.formulario = {
      codigo: '',
      nombre: '',
      descripcion: '',
      precio: 0,
      stock_minimo: 0,
      stock_actual: 0,
      categoria_id: null,
      imagen: ''
    };
    this.editandoId = null;
  }
}
