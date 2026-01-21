import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import { SchoolAccess } from './dashboard.models';

@Injectable({ providedIn: 'root' })
export class DashboardService extends BaseApiService {

  getSchoolAccess() {
    return this.get<SchoolAccess[]>('/api/teacher/dashboard/schoolaccess');
  }
}
