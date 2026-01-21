// Class Communication
export interface CommunicationItem {
  id: number;
  title: string;
  body: string;
  date: string;
}

export interface CommunicationListResponse {
  results: CommunicationItem[];
  pagination: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

// Chat models
export interface ChatListItem {
  recipient_id: string;
  student_name: string;
  student_photo_url: string;
  guardian_name: string;
  class_name: string;
  stream_name: string;
  category: string;
  category_id: number;
  message: string;
  timestamp: string;
  un_read_chats_count: number;
}

export interface ChatMessage {
  id: number;
  type: string;
  sender_id: number;
  content: {
    text: string;
  };
  timestamp: string;
  is_own_message: boolean;
}

export interface ChatDetailResponse {
  messages: ChatMessage[];
  pagination: {
    hasMore: boolean;
    nextPageCursor: number;
    totalMessages: number;
  };
}

export interface ChatCategory {
  id: number;
  name: string;
}

export interface SaveChatRequest {
  recipientId: string;
  categoryId: string;
  message: string;
}

export interface MarkChatAsReadRequest {
  recipientId: string;
  categoryId: string;
}
