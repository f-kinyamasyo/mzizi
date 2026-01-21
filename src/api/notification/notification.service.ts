import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  Notification,
  MarkNotificationRequest,
  FCMTokenRequest,
  NotificationResponse
} from './notification.models';

@Injectable({ providedIn: 'root' })
export class NotificationService extends BaseApiService {

  getNotifications() {
    return this.get<Notification[]>('/api/teacher/notifications/list');
  }

  markNotificationAsRead(payload: MarkNotificationRequest[]) {
    return this.post<NotificationResponse>('/api/teacher/notifications/mark-notification', payload);
  }

  registerFCMToken(payload: FCMTokenRequest) {
    return this.post<NotificationResponse>('/api/teacher/notifications/create-fcm-token', payload);
  }
}
