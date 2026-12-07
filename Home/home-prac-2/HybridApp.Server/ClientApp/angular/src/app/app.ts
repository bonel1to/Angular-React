import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, isDevMode, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Session {
  isAuthenticated: boolean;
  name: string | null;
}

interface DashboardItem {
  title: string;
  description: string;
  status: string;
}

interface Dashboard {
  user: string;
  generatedAt: string;
  items: DashboardItem[];
}

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  readonly reactUrl = isDevMode() ? 'http://localhost:5173/' : '/react/';
  readonly angularHomeUrl = isDevMode() ? '/' : '/angular/';

  session: Session | null = null;
  dashboard: Dashboard | null = null;
  name = '';
  error = '';
  loading = true;

  ngOnInit(): void {
    this.loadSession();
  }

  loadSession(): void {
    this.http.get<Session>('/api/auth/session').subscribe({
      next: (session) => {
        this.session = session;
        if (session.isAuthenticated) {
          this.http.get<Dashboard>('/api/dashboard').subscribe({
            next: (dashboard) => {
              this.dashboard = dashboard;
              this.loading = false;
            },
            error: () => {
              this.error = 'Не удалось загрузить данные.';
              this.loading = false;
            },
          });
        } else {
          this.dashboard = null;
          this.loading = false;
        }
      },
      error: () => {
        this.error = 'Не удалось связаться с API. Проверьте, запущен ли сервер.';
        this.loading = false;
      },
    });
  }

  login(): void {
    this.error = '';
    this.http.post<Session>('/api/auth/login', { name: this.name }).subscribe({
      next: () => this.loadSession(),
      error: (response) => {
        this.error = response.error?.message ?? 'Не удалось войти.';
      },
    });
  }

  logout(): void {
    this.http.post('/api/auth/logout', {}).subscribe({
      next: () => this.loadSession(),
      error: () => {
        this.error = 'Не удалось выйти из аккаунта.';
      },
    });
  }
}
