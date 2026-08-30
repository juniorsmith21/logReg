import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  imports: [FormsModule,CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {


   productos: any[] = [];
  modal=false
  producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 0
  };

  editar = false;
  mostrarFormulario = false;

  constructor(private http: HttpClient) {}


  ngOnInit() {
    this.listar();
  }


  listar() {

    this.http.get<any[]>(

      'http://127.0.0.1:8000/api/productos/'

    ).subscribe((respuesta) => {

      this.productos = respuesta;

    });

  }


  nuevo() {

    this.producto.id = 0;
    this.producto.nombre = '';
    this.producto.descripcion = '';
    this.producto.precio = 0;
    this.producto.stock = 0;
    this.editar = false;
    this.mostrarFormulario = true;
  }


  editarProducto(producto: any) {

    this.producto.id = producto.id;
    this.producto.nombre = producto.nombre;
    this.producto.descripcion = producto.descripcion;
    this.producto.precio = producto.precio;
    this.producto.stock = producto.stock;
    this.editar = true;
    this.mostrarFormulario = true;

  }


  guardar() {

    if (this.editar) {
      this.actualizar();

    } else {
      this.crear();
    }

  }


  crear() {

    this.http.post(
      'http://127.0.0.1:8000/api/productos/',
      this.producto
    ).subscribe(() => {
      alert('Producto guardado');
      this.listar();
      this.mostrarFormulario = false;
    });

  }


  actualizar() {
    this.http.put(
      'http://127.0.0.1:8000/api/productos/' + this.producto.id + '/',
      this.producto
    ).subscribe(() => {
      alert('Producto actualizado');
      this.listar();
      this.mostrarFormulario = false;
    });

  }


  eliminar(id: number) {
    this.http.delete(
      'http://127.0.0.1:8000/api/productos/' + id + '/'

    ).subscribe(() => {
      alert('Producto eliminado');
      this.listar();
    });
  }

  cancelar() {
    this.mostrarFormulario = false;

  }
  abrirModal(){
    this.modal=true

  }
  cerrarModal(){
    this.modal=false
  }

}

