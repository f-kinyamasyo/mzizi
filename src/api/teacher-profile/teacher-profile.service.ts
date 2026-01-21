import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  TeacherProfile,
  TeacherQualifications,
  TeacherSubjects,
  UpdateProfileRequest
} from './teacher-profile.models';

@Injectable({ providedIn: 'root' })
export class TeacherProfileService extends BaseApiService {

  getProfile() {
    return this.get<TeacherProfile>('/api/teacher/profile');
  }

  getQualifications() {
    return this.get<TeacherQualifications[]>('/api/teacher/qualifications');
  }

  getSubjects() {
    return this.get<TeacherSubjects[]>('/api/teacher/subjects');
  }

  updateProfile(payload: UpdateProfileRequest) {
    return this.put<{ message: string }>('/api/teacher/profile', payload);
  }

  uploadProfilePicture(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.post<{ url: string }>('/api/teacher/profile/upload-picture', formData);
  }
}
