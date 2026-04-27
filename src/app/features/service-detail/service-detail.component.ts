import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MonitoringService } from '../../core/services/monitoring.service';
import { Service } from '../../core/models/service.model';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss'
})
export class ServiceDetailComponent implements OnInit {
  service: Service | null = null;
  error: string | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private monitoringService: MonitoringService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/']); return; }

    this.monitoringService.getServiceById(id).subscribe({
      next: (service) => {
        console.log('Service detail:', service);
        this.service = service;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = err.status === 404
          ? '404 - Service not found'
          : '500 - Failed to load service details';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'UP': 'status-up',
      'DOWN': 'status-down',
      'WARNING': 'status-warning'
    };
    return map[status] || '';
  }

  getLogClass(level: string): string {
    const map: Record<string, string> = {
      'INFO': 'log-info',
      'WARN': 'log-warn',
      'ERROR': 'log-error'
    };
    return map[level] || '';
  }
}