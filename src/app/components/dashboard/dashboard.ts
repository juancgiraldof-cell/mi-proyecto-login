import { Component, OnInit } from '@angular/core'; // <--- Agregamos OnInit aquí
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit { 

  nombreUsuario: string = ''; 

  constructor(private router: Router) {}

  
  ngOnInit() {
    const email = localStorage.getItem('userEmail');
    
    if (email) {
      
      this.nombreUsuario = email.split('@')[0]; 
    } else {
      this.nombreUsuario = 'Usuario';
    }
  }

  irAlFormulario() {
    this.router.navigate(['/formulario']); 
  }

  logout() {
    localStorage.removeItem('userEmail'); 
    this.router.navigate(['/login']);
  }
}