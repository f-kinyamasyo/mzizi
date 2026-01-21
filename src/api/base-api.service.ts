import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BaseApiService {
  protected readonly baseUrl = environment.apiUrl;

  constructor(protected http: HttpClient) {}

  protected get<T>(url: string, params?: Record<string, any>): Observable<T> {
    return this.http.get<T>(this.baseUrl + url, {
      params: new HttpParams({ fromObject: params || {} })
    });
  }

  protected post<T>(url: string, body?: any): Observable<T> {
    return this.http.post<T>(this.baseUrl + url, body);
  }

  protected put<T>(url: string, body?: any): Observable<T> {
    return this.http.put<T>(this.baseUrl + url, body);
  }

  protected delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(this.baseUrl + url);
  }
}
