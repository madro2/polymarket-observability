import { Component, inject } from '@angular/core';
import { CommonModule, DecimalPipe, CurrencyPipe } from '@angular/common';
import { MetricsService } from '../../services/metrics';

@Component({
  selector: 'app-metrics-cards',
  standalone: true,
  imports: [CommonModule, DecimalPipe, CurrencyPipe],
  template: `
    <div class="metrics-grid">
      <!-- Balance Card -->
      <div class="metric-card">
        <div class="card-header">Balance</div>
        <div class="card-value">
          {{ formatCurrency(metricsService.metrics()?.balance || 0) }}
        </div>
        <div class="card-sub">
          <span class="positive">+{{ formatNumber(metricsService.metrics()?.total_pnl || 0) }}</span>
          all-time P&L
        </div>
      </div>

      <!-- Portfolio Value Card -->
      <div class="metric-card">
        <div class="card-header">Portfolio Value</div>
        <div class="card-value" [class.positive]="(metricsService.metrics()?.roi || 0) > 0">
          {{ formatCurrency(metricsService.metrics()?.portfolio_value || 0) }}
        </div>
        <div class="card-sub">
          <span [class.positive]="(metricsService.metrics()?.roi || 0) > 0" 
                [class.negative]="(metricsService.metrics()?.roi || 0) < 0">
            {{ formatPercent(metricsService.metrics()?.roi || 0) }}
          </span>
          ROI
        </div>
      </div>

      <!-- Win Rate Card -->
      <div class="metric-card">
        <div class="card-header">Win Rate</div>
        <div class="card-value">
          {{ formatPercent(metricsService.metrics()?.win_rate || 0, 0) }}
        </div>
        <div class="card-sub">
          {{ metricsService.metrics()?.winning_trades }}W / {{ metricsService.metrics()?.losing_trades }}L
        </div>
      </div>

      <!-- Positions Card -->
      <div class="metric-card">
        <div class="card-header">Open Positions</div>
        <div class="card-value">
          {{ metricsService.metrics()?.open_positions || 0 }}<span class="card-max">/{{ metricsService.metrics()?.max_positions || 5 }}</span>
        </div>
        <div class="card-sub">
          {{ metricsService.metrics()?.total_trades }} total trades
        </div>
      </div>

      <!-- Performance Chart -->
      <div class="metric-card chart-card">
        <div class="card-header">Performance</div>
        <div class="chart-placeholder">
          <div class="chart-bars">
            @for (bar of performanceBars; track $index) {
              <div class="chart-bar" [style.height.%]="bar"></div>
            }
          </div>
        </div>
        <div class="card-sub">
          Peak: {{ formatCurrency(metricsService.metrics()?.peak_value || 0) }}
        </div>
      </div>

      <!-- Max Drawdown Card -->
      <div class="metric-card">
        <div class="card-header">Max Drawdown</div>
        <div class="card-value negative">
          -{{ formatPercent(metricsService.metrics()?.max_drawdown || 0, 2) }}%
        </div>
        <div class="card-sub">
          Risk management
        </div>
      </div>
    </div>
  `,
  styles: [`
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .metric-card {
      background-color: #1c1c1e;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #333;
    }

    .card-header {
      font-size: 12px;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .card-value {
      font-size: 28px;
      font-weight: 600;
      font-family: 'SF Mono', Monaco, monospace;
      margin-bottom: 4px;
    }

    .card-max {
      font-size: 18px;
      color: #666;
    }

    .card-sub {
      font-size: 13px;
      color: #888;
    }

    .positive { color: #00d26a; }
    .negative { color: #ff3b30; }

    .chart-card { grid-column: span 2; }

    .chart-placeholder {
      height: 80px;
      display: flex;
      align-items: flex-end;
      margin: 16px 0;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      gap: 4px;
      height: 100%;
      width: 100%;
    }

    .chart-bar {
      flex: 1;
      background: linear-gradient(to top, #007aff, #00d26a);
      border-radius: 2px 2px 0 0;
      min-height: 4px;
    }
  `]
})
export class MetricsCardsComponent {
  metricsService = inject(MetricsService);
  
  performanceBars = [45, 52, 48, 65, 70, 60, 75, 80, 72, 85, 90, 88];

  formatCurrency(value: number): string {
    return '$' + value.toFixed(2);
  }

  formatNumber(value: number): string {
    return value.toFixed(2);
  }

  formatPercent(value: number, decimals: number = 2): string {
    return value.toFixed(decimals) + '%';
  }
}