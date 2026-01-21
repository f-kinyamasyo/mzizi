import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

/**
 * Configuration service that provides easy access to API endpoints and environment variables
 * Use this service throughout the app instead of hardcoding API endpoints
 * 
 * Example usage:
 * constructor(private configService: ConfigService) {}
 * 
 * const loginUrl = this.configService.getEndpoint('auth', 'login');
 * // Returns: /api/teacher/login
 */
@Injectable({ providedIn: 'root' })
export class ConfigService {

  /**
   * Get the base API URL
   */
  getBaseUrl(): string {
    return environment.api.baseUrl;
  }

  /**
   * Get a specific endpoint by category and name
   * @param category - The API category (e.g., 'auth', 'tasks', 'chats')
   * @param endpointName - The specific endpoint name (e.g., 'login', 'save')
   * @returns The full endpoint path
   * 
   * Example:
   * this.configService.getEndpoint('auth', 'login') 
   * // Returns: /api/teacher/login
   */
  getEndpoint(category: keyof typeof environment.api.endpoints, endpointName: string): string {
    const categoryEndpoints = (environment.api.endpoints as any)[category];
    if (!categoryEndpoints) {
      console.warn(`Category "${category}" not found in endpoints configuration`);
      return '';
    }
    const endpoint = categoryEndpoints[endpointName];
    if (!endpoint) {
      console.warn(`Endpoint "${endpointName}" not found in category "${category}"`);
      return '';
    }
    return endpoint;
  }

  /**
   * Get all endpoints for a specific category
   * @param category - The API category
   * @returns All endpoints in that category
   */
  getCategory(category: keyof typeof environment.api.endpoints): any {
    return (environment.api.endpoints as any)[category];
  }

  /**
   * Get all available endpoints
   */
  getAllEndpoints() {
    return environment.api.endpoints;
  }

  /**
   * Check if app is in production mode
   */
  isProduction(): boolean {
    return environment.production;
  }

  /**
   * Get the current environment
   */
  getEnvironment() {
    return environment;
  }

  /**
   * Switch environment (useful for testing against different backends)
   * Note: In production, this would typically be configured at build time
   */
  switchEnvironment(newBaseUrl: string): void {
    if (environment.production) {
      console.warn('Cannot switch environment in production mode');
      return;
    }
    environment.api.baseUrl = newBaseUrl;
    console.log(`Switched API base URL to: ${newBaseUrl}`);
  }
}
