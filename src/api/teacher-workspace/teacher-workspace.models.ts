export interface WorkspaceItem {
  id: number;
  title: string;
  type: string; // 'document', 'resource', 'file'
  category: string;
  created_date: string;
  updated_date: string;
  file_url?: string;
  description?: string;
}

export interface WorkspaceListResponse {
  results: WorkspaceItem[];
  pagination?: {
    has_more: boolean;
    next_page_cursor: number;
    total_count: number;
  };
}

export interface WorkspaceFolder {
  folder_id: number;
  folder_name: string;
  parent_id?: number;
  items_count: number;
  created_date: string;
}

export interface WorkspaceStats {
  total_documents: number;
  total_resources: number;
  total_storage_used: number;
  storage_limit: number;
}

export interface UploadFileRequest {
  file: File;
  folder_id?: number;
  description?: string;
}
