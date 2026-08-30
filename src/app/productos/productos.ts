import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  productos: any[] = [];
  modal = false;
  editar = false;
  mostrarFormulario = false;

  producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };

  private apiUrl = 'http://127.0.0.1:8000/api/productos/';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (respuesta) => (this.productos = respuesta),
      error: (err) => console.error('Error al listar productos:', err)
    });
  }

  nuevo() {
    this.producto = { id: 0, nombre: '', descripcion: '', precio: 0, stock: 0 };
    this.editar = false;
    this.abrirModal();
  }

  editarProducto(productoSeleccionado: any) {

    this.producto = { ...productoSeleccionado };
    this.editar = true;
    this.abrirModal();
  }

  guardar() {
    if (this.editar) {
      this.actualizar();
    } else {
      this.crear();
    }
  }

  crear() {
    this.http.post(this.apiUrl, this.producto).subscribe({
      next: () => {
        alert('Producto guardado con éxito');
        this.listar();
        this.cerrarModal();
      },
      error: (err) => console.error('Error al crear producto:', err)
    });
  }

  actualizar() {
    this.http.put(`${this.apiUrl}${this.producto.id}/`, this.producto).subscribe({
      next: () => {
        alert('Producto actualizado con éxito');
        this.listar();
        this.cerrarModal();
      },
      error: (err) => console.error('Error al actualizar producto:', err)
    });
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.http.delete(`${this.apiUrl}${id}/`).subscribe({
        next: () => {
          alert('Producto eliminado');
          this.listar();
        },
        error: (err) => console.error('Error al eliminar producto:', err)
      });
    }
  }

  abrirModal() {
    this.modal = true;
    this.mostrarFormulario = true;
  }

  cerrarModal() {
    this.modal = false;
    this.mostrarFormulario = false;
  }

  cancelar() {
    this.cerrarModal();
  }
}
