import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PerfilService {
  private apiUrl = 'http://localhost:3000/api/perfil';

  constructor(private http: HttpClient) {}

  crearPerfil(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  actualizarPerfil(data: any): Observable<any> {
    return this.http.put(this.apiUrl, data);
  }

  obtenerPerfil(id_usuario: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id_usuario}`);
  }
}