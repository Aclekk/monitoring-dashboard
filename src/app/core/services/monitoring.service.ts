import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, timer, switchMap, catchError, of, tap } from 'rxjs';
import { Service } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class MonitoringService {
  private apiUrl = 'http://localhost:3000/api';
  private servicesSubject = new BehaviorSubject<Service[]>([]);
  private errorSubject = new BehaviorSubject<string | null>(null);

  services$ = this.servicesSubject.asObservable();
  error$ = this.errorSubject.asObservable();

  private polling = false;

  constructor(private http: HttpClient) {}

  startPolling(): void {
    if (this.polling) return;
    this.polling = true;

    timer(0, 15000).pipe(
      switchMap(() =>
        this.http.get<any>(`${this.apiUrl}/services`).pipe(
          tap(res => console.log('RAW HTTP response:', res)),
          catchError(err => {
            console.error('HTTP Error:', err);
            if (err.status === 404) {
              this.errorSubject.next('404 - Endpoint not found');
            } else if (err.status === 500) {
              this.errorSubject.next('500 - Internal Server Error');
            } else {
              this.errorSubject.next('Network error - Cannot reach server');
            }
            return of(null);
          })
        )
      )
    ).subscribe(res => {
      console.log('Subscribe received:', res);
      if (res !== null) {
        const services = Array.isArray(res) ? res : [];
        this.errorSubject.next(null);
        this.servicesSubject.next(services);
      }
    });
  }

  getServiceById(id: string) {
    return this.http.get<Service>(`${this.apiUrl}/services/${id}`);
  }
}