import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html', 
  styleUrl: './login.css'      
})
export class LoginComponent {

  credentials = { email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

onLogin() {
  this.authService.login(this.credentials).subscribe({
    next: (res: any) => {
      // Guardamos el email como identificador
      localStorage.setItem('userEmail', res.usuario); 
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      alert('Email o contraseña incorrectos');
    }
  });
}

}

