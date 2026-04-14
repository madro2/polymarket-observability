import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Activity } from '../../services/metrics';

@Component({
  selector: 'app-activity-feed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="activity-feed">
      <div class="section-header">
        <h2>Recent Activity</h2>
        <span class="live-indicator">
          <span class="live-dot"></span>
          LIVE
        </span>
      </div>

      @if (activities.length === 0) {
        <div class="empty-state">
          <p>No recent activity</p>
        </div>
      } @else {
        <div class="activities">
          @for (activity of activities; track activity.timestamp + activity.message) {
            <div class="activity-item" [class]="'type-' + activity.type">
              <div class="activity-icon">
                {{ getIcon(activity.type) }}
              </div>
              <div class="activity-content">
                <span class="activity-time">{{ activity.timestamp }}</span>
                <span class="activity-message">{{ activity.message }}</span>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .activity-feed {
      background-color: #1c1c1e;
      border-radius: 12px;
      border: 1px solid #333;
      overflow: hidden;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      border-bottom: 1px solid #333;
    }

    .section-header h2 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
    }

    .live-indicator {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 600;
      color: #00d26a;
    }

    .live-dot {
      width: 6px;
      height: 6px;
      background-color: #00d26a;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }

    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: #666;
    }

    .activities {
      max-height: 500px;
      overflow-y: auto;
    }

    .activity-item {
      display: flex;
      gap: 12px;
      padding: 12px 20px;
      border-bottom: 1px solid #2c2c2e;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-icon {
      font-size: 16px;
      width: 24px;
      text-align: center;
      flex-shrink: 0;
    }

    .activity-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .activity-time {
      font-size: 11px;
      color: #666;
      font-family: 'SF Mono', Monaco, monospace;
    }

    .activity-message {
      font-size: 13px;
      color: #ccc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Type-specific colors */
    .type-trade .activity-icon {
      color: #007aff;
    }

    .type-autonomous .activity-icon {
      color: #ff9500;
    }

    .type-cycle .activity-icon {
      color: #888;
    }

    .type-warning .activity-icon {
      color: #ff9500;
    }

    .type-error .activity-icon {
      color: #ff3b30;
    }

    .type-info .activity-icon {
      color: #007aff;
    }

    .type-trade .activity-message {
      color: #fff;
    }

    .type-error .activity-message {
      color: #ff3b30;
    }
  `]
})
export class ActivityFeedComponent {
  @Input() activities: Activity[] = [];

  getIcon(type: string): string {
    switch (type) {
      case 'trade': return '📈';
      case 'autonomous': return '🤖';
      case 'cycle': return '🔄';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  }
}