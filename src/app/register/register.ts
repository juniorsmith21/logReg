import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {


  api = 'http://127.0.0.1:8000/api/usuarios/registro/'
  registro = {
    username: "",
    email: "",
    password: ""
  }
  constructor(private http: HttpClient, private router: Router){}

  enviar(){
    if(this.registro.username !='' && this.registro.email !='' && this.registro.password !=''){
      this.http.post(this.api, this.registro)
      .subscribe({
        next: (response: any) =>{
          console.log(response);
          Swal.fire({
            title: response.mensaje,
            icon: 'success'
          })
          this.router.navigate(['/dashboard'])
        }
      })
    }
    else{
      Swal.fire({
        title: "Los campos no pueden estar vacíos",
        icon: 'error'
      })
    }
    }
}
