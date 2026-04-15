import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  login(user: any) {
    return this.http.post(`${this.url}/login`, user);
  }

  registrarCliente(cliente: any) {
    return this.http.post(`${this.url}/registrar-cliente`, cliente);
  }
}