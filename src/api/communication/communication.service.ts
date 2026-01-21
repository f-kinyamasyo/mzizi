import { Injectable } from '@angular/core';
import { BaseApiService } from '../base-api.service';
import {
  CommunicationListResponse,
  ChatListItem,
  ChatDetailResponse,
  ChatCategory,
  SaveChatRequest,
  MarkChatAsReadRequest
} from './communication.models';

@Injectable({ providedIn: 'root' })
export class CommunicationService extends BaseApiService {

  // Class Communication endpoints
  fetch(
    classId: number,
    streamId: number,
    nextPaginationId = 0,
    totalItems = 10,
    search = ''
  ) {
    return this.get<CommunicationListResponse>(
      `/api/teacher/class/communication/${classId}/${streamId}`,
      { nextPaginationId, totalItems, search }
    );
  }

  create(schoolId: number, classId: number, streamId: number, payload: any) {
    return this.post(
      `/api/teacher/class/communication/${schoolId}/${classId}/${streamId}`,
      payload
    );
  }

  update(
    schoolId: number,
    classId: number,
    streamId: number,
    id: number,
    payload: any
  ) {
    return this.put(
      `/api/teacher/class/communication/${schoolId}/${classId}/${streamId}/${id}`,
      payload
    );
  }

  // Chat endpoints
  getAllChats(search: string = '', categoryId: number = 0) {
    return this.get<ChatListItem[]>('/api/teacher/chats/all-chats', {
      search,
      categoryId
    });
  }

  getChatDetails(recipientId: string, categoryId: number, search: string = '') {
    return this.get<ChatDetailResponse>('/api/teacher/chats/details', {
      recipientId,
      categoryId,
      search
    });
  }

  getChatCategories() {
    return this.get<ChatCategory[]>('/api/teacher/chats/categories');
  }

  saveChat(payload: SaveChatRequest) {
    return this.post<string>('/api/teacher/chats/save', payload);
  }

  markChatConversationAsRead(payload: MarkChatAsReadRequest) {
    return this.post<void>('/api/teacher/chats/mark-chat-conversation-as-read', payload);
  }
}
