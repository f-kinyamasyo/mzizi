export interface Notification {
  id: number;
  message: string;
  category: string;
  sender: string;
  timestamp: string;
}

export interface MarkNotificationRequest {
  NotificationId: number;
  IsRead: boolean;
}

export interface FCMTokenRequest {
  token: string;
}

export interface NotificationResponse {
  message: string;
}
