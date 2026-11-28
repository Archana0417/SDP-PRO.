/**
 * ShopLytix - Chart Management & Visual Analytics
 * Implements Chart.js renderers with custom ShopLytix Forest & Mint Green Theme
 * Includes robust SVG fallback if offline
 */

window.SHOPLYTIX_CHARTS = {
  instances: {},

  // Color tokens
  colors: {
    forest: '#174C3C',
    forestDark: '#0f3429',
    mint: '#62B895',
    mintLight: '#EAF7F0',
    mintSubtle: 'rgba(98, 184, 149, 0.25)',
    border: '#DCECE3',
    secondaryText: '#638477',
    amber: '#F59E0B',
    rose: '#EF4444'
  },

  // Destroy previous chart instance before re-creating
  destroyChart(id) {
    if (this.instances[id]) {
      this.instances[id].destroy();
      delete this.instances[id];
    }
  },

  // 1. Hourly Footfall & Shopper Traffic Chart
  renderFootfallChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    this.destroyChart(canvasId);

    if (typeof Chart === 'undefined') {
      this.renderFootfallSvgFallback(canvas);
      return;
    }

    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(98, 184, 149, 0.45)');
    gradient.addColorStop(1, 'rgba(234, 247, 240, 0.05)');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
        datasets: [
          {
            label: "Today's Footfall",
            data: [120, 240, 380, 520, 480, 430, 510, 680, 890, 1020, 780, 490, 210],
            borderColor: this.colors.forest,
            backgroundColor: gradient,
            borderWidth: 3,
            fill: true,
            tension: 0.38,
            pointBackgroundColor: this.colors.forest,
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
          },
          {
            label: '7-Day Average',
            data: [90, 180, 310, 440, 420, 390, 460, 590, 750, 860, 690, 410, 160],
            borderColor: this.colors.secondaryText,
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0.38,
            pointRadius: 0,
            pointHoverRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' },
              color: this.colors.forest
            }
          },
          tooltip: {
            backgroundColor: this.colors.forest,
            titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 12,
            cornerRadius: 8,
            displayColors: true
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Plus Jakarta Sans', size: 11 }, color: this.colors.secondaryText }
          },
          y: {
            grid: { color: this.colors.border },
            ticks: { font: { family: 'Plus Jakarta Sans', size: 11 }, color: this.colors.secondaryText }
          }
        }
      }
    });
  },

  // 2. Sales by Department / Category Donut Chart
  renderCategoryDonut(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    this.destroyChart(canvasId);

    if (typeof Chart === 'undefined') {
      this.renderCategorySvgFallback(canvas);
      return;
    }

    const ctx = canvas.getContext('2d');
    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Produce & Fresh', 'Gourmet Pantry', 'Chilled & Dairy', 'Organic Bakery', 'Beverages & Coffee'],
        datasets: [
          {
            data: [34, 26, 18, 12, 10],
            backgroundColor: [
              this.colors.forest,
              this.colors.mint,
              '#2E7D63',
              '#A2D9C1',
              '#88A397'
            ],
            borderColor: '#FFFFFF',
            borderWidth: 3,
            hoverOffset: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 10,
              padding: 14,
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' },
              color: this.colors.forest
            }
          },
          tooltip: {
            backgroundColor: this.colors.forest,
            callbacks: {
              label: function(item) {
                return ` ${item.label}: ${item.raw}% of revenue`;
              }
            }
          }
        }
      }
    });
  },

  // 3. Queue Wait Time vs SLA Trend
  renderQueueTrendChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    this.destroyChart(canvasId);

    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['10:00', '12:00', '14:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
        datasets: [
          {
            type: 'bar',
            label: 'Avg Wait Time (Min)',
            data: [1.2, 1.8, 1.4, 2.1, 2.9, 4.8, 3.6, 1.9],
            backgroundColor: function(context) {
              const val = context.raw;
              if (val > 4) return '#EF4444';
              if (val > 2.5) return '#F59E0B';
              return '#62B895';
            },
            borderRadius: 6,
            maxBarThickness: 28
          },
          {
            type: 'line',
            label: 'Target SLA (< 3.0 min)',
            data: [3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0],
            borderColor: this.colors.forest,
            borderWidth: 2,
            borderDash: [6, 4],
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { boxWidth: 10, font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' } }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: this.colors.border },
            ticks: {
              callback: function(v) { return v + ' min'; }
            }
          }
        }
      }
    });
  },

  // 4. Multi-Branch Chain Comparison Bar Chart
  renderBranchBenchmarkChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    this.destroyChart(canvasId);

    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Downtown Flagship', 'Metro Galleria', 'North Point Tech', 'Grand Horizon', 'Waterfront Living'],
        datasets: [
          {
            label: 'Daily Revenue ($k)',
            data: [38.4, 29.1, 52.9, 74.2, 22.8],
            backgroundColor: this.colors.forest,
            borderRadius: 6,
            maxBarThickness: 24
          },
          {
            label: 'Footfall (x100 visitors)',
            data: [38.4, 21.4, 18.9, 4.8, 26.5],
            backgroundColor: this.colors.mint,
            borderRadius: 6,
            maxBarThickness: 24
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { boxWidth: 12, font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' } }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: { grid: { color: this.colors.border } }
        }
      }
    });
  },

  // SVG Fallbacks in case CDN is unavailable
  renderFootfallSvgFallback(canvas) {
    const parent = canvas.parentElement;
    if (!parent) return;
    parent.innerHTML = `
      <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; color:#174C3C; font-family:'Plus Jakarta Sans', sans-serif;">
        <svg viewBox="0 0 500 180" style="width:100%; height:160px; overflow:visible;">
          <defs>
            <linearGradient id="mintGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#62B895" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#EAF7F0" stop-opacity="0.05"/>
            </linearGradient>
          </defs>
          <path d="M 20 150 Q 80 120 140 100 T 260 70 T 360 30 T 480 120 L 480 160 L 20 160 Z" fill="url(#mintGrad)"/>
          <path d="M 20 150 Q 80 120 140 100 T 260 70 T 360 30 T 480 120" fill="none" stroke="#174C3C" stroke-width="3"/>
          <line x1="20" y1="160" x2="480" y2="160" stroke="#DCECE3" stroke-width="1"/>
          <circle cx="360" cy="30" r="5" fill="#174C3C" stroke="#fff" stroke-width="2"/>
          <text x="360" y="18" fill="#174C3C" font-size="11" font-weight="bold" text-anchor="middle">Peak: 1,020 (18:00)</text>
        </svg>
        <div style="font-size:12px; color:#638477; margin-top:8px;">Live Footfall Curve: 3,840 Daily Visitors (+9.2%)</div>
      </div>
    `;
  },

  renderCategorySvgFallback(canvas) {
    const parent = canvas.parentElement;
    if (!parent) return;
    parent.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:center; height:100%; gap:20px; font-family:'Plus Jakarta Sans', sans-serif;">
        <svg viewBox="0 0 120 120" style="width:110px; height:110px;">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#174C3C" stroke-width="20" stroke-dasharray="100 200" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="45" fill="none" stroke="#62B895" stroke-width="20" stroke-dasharray="70 200" stroke-dashoffset="-100" transform="rotate(-90 60 60)"/>
          <circle cx="60" cy="60" r="45" fill="none" stroke="#A2D9C1" stroke-width="20" stroke-dasharray="50 200" stroke-dashoffset="-170" transform="rotate(-90 60 60)"/>
        </svg>
        <div style="font-size:11px; color:#174C3C; display:flex; flex-direction:column; gap:4px;">
          <span style="display:flex; align-items:center; gap:6px;"><span style="width:8px; height:8px; border-radius:2px; background:#174C3C; display:inline-block;"></span> Produce (34%)</span>
          <span style="display:flex; align-items:center; gap:6px;"><span style="width:8px; height:8px; border-radius:2px; background:#62B895; display:inline-block;"></span> Gourmet (26%)</span>
          <span style="display:flex; align-items:center; gap:6px;"><span style="width:8px; height:8px; border-radius:2px; background:#A2D9C1; display:inline-block;"></span> Dairy & Bakery (22%)</span>
        </div>
      </div>
    `;
  },

  // 5. KPI Modal: Hourly Sales Chart
  renderKpiHourlySales(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 200);
    grad.addColorStop(0, 'rgba(23, 76, 60, 0.4)');
    grad.addColorStop(1, 'rgba(234, 247, 240, 0.05)');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
        datasets: [{
          label: 'Hourly Sales Volume ($)',
          data: [1800, 2400, 3200, 4100, 3900, 3600, 4400, 5600, 6800, 6100, 4200, 2900, 1620],
          borderColor: this.colors.forest,
          backgroundColor: grad,
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointBackgroundColor: this.colors.forest,
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return ' Sales: $' + ctx.raw.toLocaleString(); }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: this.colors.border }, ticks: { callback: v => '$' + v, font: { size: 10 } } }
        }
      }
    });
  },

  // 6. KPI Modal: Dwell Histogram Chart
  renderKpiDwellChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['< 5 mins (Quick)', '5–15 mins (Targeted)', '15–30 mins (Core Grocery)', '> 30 mins (Extended)'],
        datasets: [{
          label: '% of Total Visitors',
          data: [14, 28, 42, 16],
          backgroundColor: [this.colors.mint, this.colors.forest, '#2E7D63', '#A2D9C1'],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function(ctx) { return ' ' + ctx.raw + '% of shoppers'; }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: this.colors.border }, ticks: { callback: v => v + '%', font: { size: 10 } } }
        }
      }
    });
  },

  // 7. KPI Modal: Lane Queue Comparison Chart
  renderKpiLaneComparison(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Lane 01 (Express)', 'Lane 02 (Full)', 'Lane 03 (NFC)', 'Lane 04 (Full)', 'Lane 05 (Self A)', 'Lane 06 (Self B)'],
        datasets: [
          {
            label: 'Avg Wait (mins)',
            data: [1.2, 3.1, 0.8, 4.8, 1.4, 1.7],
            backgroundColor: ['#62B895', '#F59E0B', '#62B895', '#EF4444', '#62B895', '#62B895'],
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: this.colors.border }, ticks: { callback: v => v + 'm', font: { size: 10 } } }
        }
      }
    });
  },

  // 8. KPI Modal: Conversion Rate Trend Chart
  renderKpiConversionTrend(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 200);
    grad.addColorStop(0, 'rgba(98, 184, 149, 0.45)');
    grad.addColorStop(1, 'rgba(234, 247, 240, 0.05)');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
        datasets: [
          {
            label: 'Conversion Rate (%)',
            data: [21.5, 24.2, 26.8, 27.4, 31.8, 34.6, 33.1, 28.5, 22.0],
            borderColor: this.colors.forest,
            backgroundColor: grad,
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
            pointBackgroundColor: this.colors.forest,
            pointRadius: 3
          },
          {
            label: 'Store Target (25%)',
            data: [25, 25, 25, 25, 25, 25, 25, 25, 25],
            borderColor: this.colors.mint,
            borderWidth: 1.5,
            borderDash: [5, 5],
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { boxWidth: 10, font: { family: 'Plus Jakarta Sans', size: 10, weight: '600' } }
          },
          tooltip: {
            callbacks: {
              label: function(ctx) { return ' ' + ctx.dataset.label + ': ' + ctx.raw + '%'; }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: this.colors.border }, ticks: { callback: v => v + '%', font: { size: 10 } }, min: 15, max: 40 }
        }
      }
    });
  },

  // 10. Waste Analytics & Prevention Trend (Daily, Weekly, Monthly)
  renderWasteTrendChart(canvasId, timeframe = 'weekly') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const wasteData = window.SHOPLYTIX_DATA.expiryWaste && window.SHOPLYTIX_DATA.expiryWaste.wasteAnalytics;
    const dataObj = (wasteData && wasteData[timeframe]) ? wasteData[timeframe] : (wasteData && wasteData.weekly);
    if (!dataObj) return;

    const ctx = canvas.getContext('2d');

    const gradSaved = ctx.createLinearGradient(0, 0, 0, 260);
    gradSaved.addColorStop(0, 'rgba(98, 184, 149, 0.4)');
    gradSaved.addColorStop(1, 'rgba(234, 247, 240, 0.05)');

    const gradIncurred = ctx.createLinearGradient(0, 0, 0, 260);
    gradIncurred.addColorStop(0, 'rgba(107, 29, 47, 0.35)');
    gradIncurred.addColorStop(1, 'rgba(253, 242, 244, 0.05)');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dataObj.labels,
        datasets: [
          {
            label: 'Waste Prevented & Saved ($)',
            data: dataObj.wasteSaved,
            borderColor: '#174C3C',
            backgroundColor: gradSaved,
            fill: true,
            tension: 0.38,
            borderWidth: 2.8,
            pointBackgroundColor: '#174C3C',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
          },
          {
            label: 'Incurred Waste Loss ($)',
            data: dataObj.wasteIncurred,
            borderColor: '#6B1D2F',
            backgroundColor: gradIncurred,
            fill: true,
            tension: 0.38,
            borderWidth: 2.2,
            borderDash: [4, 4],
            pointBackgroundColor: '#6B1D2F',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 1.5,
            pointRadius: 3.5,
            pointHoverRadius: 5.5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' },
              color: '#1F2421'
            }
          },
          tooltip: {
            backgroundColor: '#1F2421',
            titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' },
            bodyFont: { family: 'Plus Jakarta Sans' },
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function(ctx) {
                return ' ' + ctx.dataset.label + ': $' + ctx.raw.toLocaleString();
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Plus Jakarta Sans', size: 10 } }
          },
          y: {
            grid: { color: '#E8DFC8' },
            ticks: {
              callback: v => '$' + v,
              font: { family: 'Plus Jakarta Sans', size: 10 }
            }
          }
        }
      }
    });
  },

  // 11. Category Waste Distribution (Donut / Polar)
  renderWasteCategoryChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    this.destroyChart(canvasId);
    if (typeof Chart === 'undefined') return;

    const wasteData = window.SHOPLYTIX_DATA.expiryWaste && window.SHOPLYTIX_DATA.expiryWaste.wasteAnalytics;
    const dataObj = wasteData && wasteData.categoryBreakdown;
    if (!dataObj) return;

    const ctx = canvas.getContext('2d');

    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: dataObj.labels,
        datasets: [{
          data: dataObj.values,
          backgroundColor: dataObj.colors,
          borderWidth: 2,
          borderColor: '#FFFDF9',
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              boxWidth: 10,
              font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' },
              color: '#1F2421',
              padding: 12
            }
          },
          tooltip: {
            backgroundColor: '#1F2421',
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function(ctx) {
                return ' ' + ctx.label + ': ' + ctx.raw + '% of waste';
              }
            }
          }
        }
      }
    });
  }
};
