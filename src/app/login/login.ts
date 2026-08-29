import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
usuario={
"username":'',
"password":''
}

constructor(
    private http: HttpClient,
    private router: Router
  ) {}


login(){
this.http.post('http://127.0.0.1:8000/api/usuarios/login/',
  this.usuario).subscribe({
    next:(res:any)=>{
      console.log(res)
      alert(res.mensaje)
      
    }
  })

}

register(){
this.router.navigate(['/register']);
}



}
