import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {lastValueFrom, Observable, of } from 'rxjs'; // Importe Observable e of
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

interface AuthResponse {
  success: boolean;
  token?: string;
  message?: string;
  // Outras informações que o backend possa retornar
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private url = ''; // Substitua pela URL real

   async loadEnvironment(): Promise<void> {
      const env = await lastValueFrom(this.http.get('/assets/env.json'));
      this.url = (env as any).apiUrl;
    }

  // Para simulação (remova em um ambiente real)
//   private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
//   public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    // Verifica se há um token no localStorage ao inicializar (para manter a sessão)
    const token = localStorage.getItem('authToken');
   //this.isAuthenticatedSubject.next(!!token);
  }

  login(username: string, password: string): Observable<AuthResponse> {
    // Aqui você fará a chamada HTTP para o seu backend
    return this.http.post<AuthResponse>(`${this.url}/Login/Login`, { username, password })
      .pipe(
        tap((response) => {
          if (response.success && response.token) {
            // Se o login for bem-sucedido e houver um token, armazene-o
            localStorage.setItem('authToken', response.token);
            //this.isAuthenticatedSubject.next(true);
          }
        }),
        catchError((error) => {
          console.error('Erro no login:', error);
          //this.isAuthenticatedSubject.next(false);
          // Você pode personalizar o tratamento de erro aqui, talvez retornando um Observable com o erro
          return of({ success: false, message: 'Credenciais inválidas' });
        })
      );
  }

  logout(): void {
    // Limpa o token e atualiza o estado de autenticação
    localStorage.removeItem('authToken');
    //this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/auth/login']); // Redireciona para a tela de login
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }

  // Outros métodos relacionados à autenticação podem ser adicionados aqui,
  // como recuperação de senha, registro, verificação de token, etc.
}