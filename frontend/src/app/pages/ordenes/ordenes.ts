import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrdenService } from '../../services/orden';
import { ProveedorService } from '../../services/proveedor';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-ordenes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ordenes.html',
  styleUrl: './ordenes.css',
})
export class Ordenes implements OnInit {
  ordenes: any[] = [];
  proveedores: any[] = [];
  productos: any[] = [];
  proveedorId: number | null = null;
  items: Array<{ producto_id: number; cantidad: number; precio: number; nombre?: string }> = [];
  productoId: number | null = null;
  cantidad = 1;
  precio = 0;
  mensaje: string | null = null;

  constructor(
    private ordenService: OrdenService,
    private proveedorService: ProveedorService,
    private productoService: ProductoService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loadOrdenes();
    this.loadProveedores();
    this.loadProductos();
  }

  loadOrdenes() {
    this.ordenService.list().subscribe({
      next: (data) => {
        this.ordenes = data;
      },
      error: () => {
        this.mensaje = 'No se pudieron cargar las órdenes';
      }
    });
  }

  loadProveedores() {
    this.proveedorService.list().subscribe({
      next: (data) => {
        this.proveedores = data;
      }
    });
  }

  loadProductos() {
    this.productoService.list().subscribe({
      next: (data) => {
        this.productos = data;
      }
    });
  }

  agregarItem() {
    if (!this.productoId || !this.cantidad || this.cantidad <= 0) {
      return;
    }

    const producto = this.productos.find((p) => p.id === this.productoId);
    if (!producto) {
      return;
    }

    this.items.push({
      producto_id: this.productoId,
      cantidad: this.cantidad,
      precio: this.precio || producto.precio,
      nombre: producto.nombre
    });

    this.productoId = null;
    this.cantidad = 1;
    this.precio = 0;
  }

  eliminarItem(index: number) {
    this.items.splice(index, 1);
  }

  crearOrden() {
    if (!this.proveedorId || this.items.length === 0) {
      this.mensaje = 'Selecciona un proveedor y agrega al menos un producto';
      return;
    }

    const payload = {
      proveedor_id: this.proveedorId,
      productos: this.items.map((i) => ({
        producto_id: i.producto_id,
        cantidad: i.cantidad,
        precio: i.precio
      }))
    };

    this.ordenService.create(payload).subscribe({
      next: () => {
        this.mensaje = 'Orden creada correctamente';
        this.items = [];
        this.proveedorId = null;
        this.loadOrdenes();
      },
      error: () => {
        this.mensaje = 'Error al crear la orden';
      }
    });
  }

  cambiarEstado(orden: any, estado: string) {
    this.ordenService.changeStatus(orden.id, estado).subscribe({
      next: () => {
        this.mensaje = `Orden marcada como ${estado}`;
        this.loadOrdenes();
      },
      error: () => {
        this.mensaje = 'Error al cambiar el estado';
      }
    });
  }
}
