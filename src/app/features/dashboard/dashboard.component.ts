import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { MonitoringService } from '../../core/services/monitoring.service';
import { Service } from '../../core/models/service.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  services: Service[] = [];
  error: string | null = null;
  lastUpdated: Date = new Date();
  changedServiceIds: Set<string> = new Set();
  private previousStatuses: Map<string, string> = new Map();
  private destroy$ = new Subject<void>();

  constructor(
    private monitoringService: MonitoringService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.monitoringService.startPolling();

    this.monitoringService.services$
      .pipe(takeUntil(this.destroy$))
      .subscribe(services => {
        // Detect changed services
        services.forEach(service => {
          const prev = this.previousStatuses.get(service.id);
          if (prev && prev !== service.status) {
            this.changedServiceIds.add(service.id);
            setTimeout(() => {
              this.changedServiceIds.delete(service.id);
              this.cdr.detectChanges();
            }, 2000);
          }
          this.previousStatuses.set(service.id, service.status);
        });

        this.services = [...services];
        this.lastUpdated = new Date();
        this.cdr.detectChanges();
      });

    this.monitoringService.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => {
        this.error = error;
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get totalServices(): number { return this.services.length; }
  get upCount(): number { return this.services.filter(s => s.status === 'UP').length; }
  get downCount(): number { return this.services.filter(s => s.status === 'DOWN').length; }
  get warningCount(): number { return this.services.filter(s => s.status === 'WARNING').length; }

  isChanged(id: string): boolean { return this.changedServiceIds.has(id); }

  navigateToDetail(id: string): void {
    this.router.navigate(['/service', id]);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = { 'UP': 'status-up', 'DOWN': 'status-down', 'WARNING': 'status-warning' };
    return map[status] || '';
  }

  getResponseTimeClass(ms: number): string {
    if (ms === 0) return 'rt-dead';
    if (ms < 200) return 'rt-good';
    if (ms < 800) return 'rt-warn';
    return 'rt-bad';
  }
}