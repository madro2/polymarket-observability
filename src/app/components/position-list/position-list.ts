import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Position } from '../../services/metrics';

@Component({
  selector: 'app-position-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="position-list">
      <div class="section-header">
        <h2>Open Positions</h2>
        <span class="count">{{ positions.length }}</span>
      </div>

      @if (positions.length === 0) {
        <div class="empty-state">
          <div class="empty-icon">📊</div>
          <p>No open positions</p>
          <span>Bot is scanning for opportunities...</span>
        </div>
      } @else {
        <div class="positions">
          @for (pos of positions; track pos.id) {
            <div class="position-card">
              <div class="position-header">
                <span class="side-badge" [class.yes]="pos.side === 'YES'" [class.no]="pos.side === 'NO'">
                  {{ pos.side }}
                </span>
                <span class="question">{{ truncate(pos.question, 60) }}</span>
              </div>
              
              <div class="position-prices">
                <div class="price-item">
                  <span class="label">Entry</span>
                  <span class="value">{{ pos.entry_price | number:'1.2-2' }}</span>
                </div>
                <div class="price-item">
                  <span class="label">Current</span>
                  <span class="value" [class.up]="getPriceChange(pos) > 0" [class.down]="getPriceChange(pos) < 0">
                    {{ pos.current_price | number:'1.2-2' }}
                  </span>
                </div>
                <div class="price-item">
                  <span class="label">Size</span>
                  <span class="value">\${{ pos.size | number:'1.2-2' }}</span>
                </div>
              </div>

              <div class="position-pnl">
                <div class="pnl-item">
                  <span class="label">P&L</span>
                  <span class="value pnl" [class.positive]="pos.pnl >= 0" [class.negative]="pos.pnl < 0">
                    {{ pos.pnl >= 0 ? '+' : '' }}\${{ pos.pnl | number:'1.2-2' }}
                  </span>
                </div>
                <div class="pnl-item">
                  <span class="label">Return</span>
                  <span class="value pnl-pct" [class.positive]="pos.pnl_pct >= 0" [class.negative]="pos.pnl_pct < 0">
                    {{ pos.pnl_pct >= 0 ? '+' : '' }}{{ pos.pnl_pct | number:'1.1-1' }}%
                  </span>
                </div>
              </div>

              <!-- Mini P&L bar -->
              <div class="pnl-bar">
                <div class="pnl-fill" 
                     [style.width.%]="getPnLBarWidth(pos)"
                     [class.positive]="pos.pnl >= 0"
                     [class.negative]="pos.pnl < 0">
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .position-list {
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

    .count {
      background-color: #007aff;
      color: white;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 12px;
    }

    .empty-state {
      padding: 40px 20px;
      text-align: center;
      color: #666;
    }

    .empty-icon {
      font-size: 32px;
      margin-bottom: 8px;
    }

    .empty-state p {
      margin: 0 0 4px 0;
      color: #888;
    }

    .empty-state span {
      font-size: 13px;
    }

    .positions {
      max-height: 500px;
      overflow-y: auto;
    }

    .position-card {
      padding: 16px 20px;
      border-bottom: 1px solid #2c2c2e;
    }

    .position-card:last-child {
      border-bottom: none;
    }

    .position-header {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 12px;
    }

    .side-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .side-badge.yes {
      background-color: rgba(0, 210, 106, 0.2);
      color: #00d26a;
    }

    .side-badge.no {
      background-color: rgba(255, 59, 48, 0.2);
      color: #ff3b30;
    }

    .question {
      font-size: 14px;
      line-height: 1.4;
    }

    .position-prices {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 12px;
    }

    .price-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .price-item .label {
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
    }

    .price-item .value {
      font-size: 14px;
      font-weight: 500;
      font-family: 'SF Mono', Monaco, monospace;
    }

    .price-item .value.up {
      color: #00d26a;
    }

    .price-item .value.down {
      color: #ff3b30;
    }

    .position-pnl {
      display: flex;
      gap: 24px;
      margin-bottom: 8px;
    }

    .pnl-item {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .pnl-item .label {
      font-size: 12px;
      color: #666;
    }

    .pnl-item .value {
      font-weight: 600;
      font-size: 14px;
    }

    .pnl-item .value.positive {
      color: #00d26a;
    }

    .pnl-item .value.negative {
      color: #ff3b30;
    }

    .pnl-bar {
      height: 3px;
      background-color: #2c2c2e;
      border-radius: 2px;
      overflow: hidden;
    }

    .pnl-fill {
      height: 100%;
      border-radius: 2px;
      transition: width 0.3s ease;
    }

    .pnl-fill.positive {
      background-color: #00d26a;
    }

    .pnl-fill.negative {
      background-color: #ff3b30;
    }
  `]
})
export class PositionListComponent {
  @Input() positions: Position[] = [];

  truncate(text: string, length: number): string {
    return text.length > length ? text.substring(0, length) + '...' : text;
  }

  getPriceChange(pos: Position): number {
    return pos.current_price - pos.entry_price;
  }

  getPnLBarWidth(pos: Position): number {
    // Normalize to 0-100% based on reasonable P&L range
    const maxPnL = pos.invested * 0.5; // 50% max expected
    const pct = Math.min(Math.abs(pos.pnl) / maxPnL * 100, 100);
    return pct;
  }
}