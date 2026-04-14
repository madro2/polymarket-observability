import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { interval, switchMap, startWith } from 'rxjs';

export interface Position {
  id: string;
  question: string;
  side: 'YES' | 'NO';
  entry_price: number;
  current_price: number;
  size: number;
  invested: number;
  pnl: number;
  pnl_pct: number;
}

export interface Activity {
  timestamp: string;
  type: 'trade' | 'autonomous' | 'cycle' | 'warning' | 'error' | 'info';
  message: string;
}

export interface Trade {
  action: string;
  side: string;
  price: number;
  pnl?: number;
  size?: number;
  timestamp?: string;
}

export interface Metrics {
  timestamp: string;
  balance: number;
  portfolio_value: number;
  initial_balance: number;
  total_pnl: number;
  roi: number;
  open_positions: number;
  max_positions: number;
  win_rate: number;
  total_trades: number;
  winning_trades: number;
  losing_trades: number;
  max_drawdown: number;
  peak_value: number;
  positions: Position[];
  recent_trades: Trade[];
  recent_activity: Activity[];
}

@Injectable({
  providedIn: 'root'
})
export class MetricsService {
  private apiUrl = 'http://localhost:8080/api';
  
  metrics = signal<Metrics | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  lastUpdate = signal<Date | null>(null);

  constructor(private http: HttpClient) {
    // Poll every 5 seconds
    interval(5000)
      .pipe(
        startWith(0),
        switchMap(() => this.fetchMetrics())
      )
      .subscribe({
        next: (data) => {
          this.metrics.set(data);
          this.loading.set(false);
          this.lastUpdate.set(new Date());
        },
        error: (err) => {
          console.error('Failed to fetch metrics:', err);
          this.error.set('Cannot connect to bot API. Is the bot running with observability enabled?');
          this.loading.set(false);
        }
      });
  }

  private fetchMetrics() {
    return this.http.get<Metrics>(`${this.apiUrl}/metrics`);
  }

  getMetrics() {
    return this.metrics;
  }

  getLoading() {
    return this.loading;
  }

  getError() {
    return this.error;
  }

  getPositions() {
    return this.metrics()?.positions ?? [];
  }

  getRecentActivity() {
    return this.metrics()?.recent_activity ?? [];
  }

  getRecentTrades() {
    return this.metrics()?.recent_trades ?? [];
  }
}