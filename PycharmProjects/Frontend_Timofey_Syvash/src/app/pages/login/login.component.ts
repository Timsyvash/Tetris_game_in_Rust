import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, LoginRequest } from '../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  credentials: LoginRequest = {
    email: '',
    password: ''
  };
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  public async onSubmit(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const response = await this.authService.login(this.credentials);
      console.log('Вхід успішний', response);
      this.router.navigate(['/tournaments']);
    } catch (error: any) {
      this.errorMessage = error.message || 'Не вдалося ввійти. Спробуйте ще раз.';
    } finally {
      this.isLoading = false;
    }
  }
}