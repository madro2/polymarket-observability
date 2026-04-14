import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MetricsService } from '../../services/metrics';
import { MetricsCardsComponent } from '../metrics-cards/metrics-cards';
import { PositionListComponent } from '../position-list/position-list';
import { ActivityFeedComponent } from '../activity-feed/activity-feed';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, MetricsCardsComponent, PositionListComponent, ActivityFeedComponent],
  template: `
    <div class="dashboard">
      <header class="header">
        <div class="header-content">
          <h1>📊 Polymarket Bot</h1>
          <div class="status">
            <span class="status-dot" [class.connected]="!metricsService.getError()"></span>
            <span>{{ metricsService.getError() ? 'Disconnected' : 'Connected' }}</span>
            @if (metricsService.lastUpdate()) {
              <span class="last-update">Last update: {{ formatTime(metricsService.lastUpdate()) }}</span>
            }
          </div>
        </div>
      </header>

      @if (metricsService.getLoading()()) {
        <div class="loading">
          <div class="spinner"></div>
          <p>Connecting to bot...</p>
        </div>
      } @else if (metricsService.getError()()) {
        <div class="error-state">
          <div class="error-icon">⚠️</div>
          <h2>Cannot Connect to Bot</h2>
          <p>{{ metricsService.getError() }}</p>
          <div class="error-help">
            <h3>Troubleshooting:</h3>
            <ol>
              <li>Make sure the bot is running</li>
              <li>Check that ENABLE_OBSERVABILITY_API=true is set</li>
              <li>Verify the bot is running on port 8080</li>
            </ol>
          </div>
        </div>
      } @else {
        <div class="content">
          <app-metrics-cards />
          
          <div class="main-grid">
            <app-position-list [positions]="metricsService.getPositions()" />
            <app-activity-feed [activities]="metricsService.getRecentActivity()" />
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .dashboard {
      min-height: 100vh;
      background-color: #000;
    }

    .header {
      background-color: #1c1c1e;
      padding: 16px 24px;
      border-bottom: 1px solid #333;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
    }

    .status {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #888;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #ff3b30;
    }

    .status-dot.connected {
      background-color: #00d26a;
    }

    .last-update {
      margin-left: 16px;
      padding-left: 16px;
      border-left: 1px solid #333;
    }

    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 60vh;
      gap: 16px;
      color: #888;
    }

    .error-state {
      max-width: 500px;
      margin: 60px auto;
      padding: 32px;
      text-align: center;
    }

    .error-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    .error-state h2 {
      margin: 0 0 8px 0;
      color: #ff3b30;
    }

    .error-state p {
      color: #888;
      margin-bottom: 24px;
    }

    .error-help {
      background-color: #1c1c1e;
      border-radius: 12px;
      padding: 20px;
      text-align: left;
    }

    .error-help h3 {
      margin: 0 0 12px 0;
      font-size: 14px;
      color: #888;
    }

    .error-help ol {
      margin: 0;
      padding-left: 20px;
      color: #ccc;
    }

    .error-help li {
      margin-bottom: 8px;
    }

    .content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 24px;
    }

    .main-grid {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 24px;
      margin-top: 24px;
    }

    @media (max-width: 1024px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  metricsService = inject(MetricsService);

  formatTime(date: Date | null): string {
    if (!date) return '';
    return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
}