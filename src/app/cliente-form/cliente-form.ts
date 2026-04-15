import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth'; 

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.css'
})
export class ClienteFormComponent {

cliente = {
  nombre: '',
  apellido: '',
  cedula: '',
  email: '',
  telefono: '',
  sexo: '',
  direccion: '',
  fecha_nacimiento: '',
  estado_civil: '', 
  nacionalidad: ''  
};

  constructor(private authService: AuthService) {}

  guardarCliente() {
    this.authService.registrarCliente(this.cliente).subscribe({
      next: (res) => {
        alert('¡Cliente guardado en MySQL Workbench!');
        this.limpiarFormulario();
      },
      error: (err) => {
        alert('Error al guardar. Revisa que el backend esté corriendo.');
        console.error(err);
      }
    });
  }

  limpiarFormulario() {
    this.cliente = {
      nombre: '', apellido: '', cedula: '', email: '', 
      telefono: '', sexo: '', direccion: '', fecha_nacimiento: '', estado_civil:'', nacionalidad:''
    };
  }
}