import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  nombre: string = '';
  edad: number | null = null;
  resultado: string = '';

  enviarFormulario() {
    console.log(this.nombre + ' ' + this.edad);
    this.resultado = `Bienvenido ${this.nombre} (${this.edad} años)`;
  }
}