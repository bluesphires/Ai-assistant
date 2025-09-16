const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  subscription: {
    plan: 'free' | 'pro' | 'enterprise';
    status: 'active' | 'inactive' | 'cancelled';
  };
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: string;
  };
  messageCount: number;
  lastActive: string;
}

export interface Chat {
  _id: string;
  title: string;
  description?: string;
  type: 'general' | 'code' | 'creative' | 'analysis' | 'custom';
  settings: {
    model: string;
    temperature: number;
    maxTokens: number;
    systemPrompt: string;
  };
  isActive: boolean;
  isArchived: boolean;
  lastMessageAt: string;
  messageCount: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  _id: string;
  chat: string;
  user: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  type: 'text' | 'image' | 'file' | 'code';
  metadata: {
    tokens: number;
    model: string;
    temperature: number;
    processingTime: number;
    error?: string;
  };
  attachments: Array<{
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    url: string;
  }>;
  isEdited: boolean;
  reactions: Array<{
    user: string;
    emoji: string;
    createdAt: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T> {
  status: string;
  message?: string;
  data: T;
}

// API Client
class ApiClient {
  private baseURL: string;
  private token: string | null;

  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      ...options,
      headers: this.getHeaders(),
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Set token (called after login)
  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  // Clear token (called after logout)
  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.token;
  }

  // Authentication APIs
  async register(userData: { name: string; email: string; password: string }): Promise<AuthResponse> {
    const response = await this.request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response as AuthResponse;
  }

  async login(credentials: { email: string; password: string }): Promise<AuthResponse> {
    const response = await this.request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response as AuthResponse;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.request<{ user: User }>('/auth/me');
    return response.data.user;
  }

  async updateProfile(profileData: { name?: string; preferences?: any }): Promise<User> {
    const response = await this.request<{ user: User }>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    return response.data.user;
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const response = await this.request<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    return response.data;
  }

  async resetPassword(resetToken: string, password: string): Promise<AuthResponse> {
    const response = await this.request<{ user: User; token: string }>(`/auth/reset-password/${resetToken}`, {
      method: 'PUT',
      body: JSON.stringify({ password }),
    });
    
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response as AuthResponse;
  }

  async logout(): Promise<void> {
    await this.request('/auth/logout', { method: 'POST' });
    this.clearToken();
  }

  // Chat APIs
  async getChats(params?: { page?: number; limit?: number; type?: string; isArchived?: boolean }): Promise<{
    chats: Chat[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalChats: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.type) queryParams.append('type', params.type);
    if (params?.isArchived !== undefined) queryParams.append('isArchived', params.isArchived.toString());

    const endpoint = `/chat${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await this.request<{
      chats: Chat[];
      pagination: any;
    }>(endpoint);
    
    return response.data;
  }

  async getChat(chatId: string, params?: { page?: number; limit?: number }): Promise<{
    chat: Chat;
    messages: Message[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalMessages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/chat/${chatId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await this.request<{
      chat: Chat;
      messages: Message[];
      pagination: any;
    }>(endpoint);
    
    return response.data;
  }

  async createChat(chatData: {
    title: string;
    description?: string;
    type?: string;
    settings?: any;
    tags?: string[];
  }): Promise<Chat> {
    const response = await this.request<{ chat: Chat }>('/chat', {
      method: 'POST',
      body: JSON.stringify(chatData),
    });
    return response.data.chat;
  }

  async sendMessage(chatId: string, messageData: {
    content: string;
    type?: string;
    attachments?: any[];
  }): Promise<{
    userMessage: Message;
    aiMessage: Message;
  }> {
    const response = await this.request<{
      userMessage: Message;
      aiMessage: Message;
    }>(`/chat/${chatId}/message`, {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
    return response.data;
  }

  async updateChat(chatId: string, chatData: {
    title?: string;
    description?: string;
    type?: string;
    settings?: any;
    tags?: string[];
  }): Promise<Chat> {
    const response = await this.request<{ chat: Chat }>(`/chat/${chatId}`, {
      method: 'PUT',
      body: JSON.stringify(chatData),
    });
    return response.data.chat;
  }

  async archiveChat(chatId: string, isArchived: boolean): Promise<Chat> {
    const response = await this.request<{ chat: Chat }>(`/chat/${chatId}/archive`, {
      method: 'PATCH',
      body: JSON.stringify({ isArchived }),
    });
    return response.data.chat;
  }

  async deleteChat(chatId: string): Promise<void> {
    await this.request(`/chat/${chatId}`, { method: 'DELETE' });
  }

  async getChatStats(): Promise<{
    totalChats: number;
    activeChats: number;
    archivedChats: number;
    totalMessages: number;
    typeDistribution: Array<{ _id: string; count: number }>;
  }> {
    const response = await this.request<{
      totalChats: number;
      activeChats: number;
      archivedChats: number;
      totalMessages: number;
      typeDistribution: Array<{ _id: string; count: number }>;
    }>('/chat/stats');
    return response.data;
  }

  // Message APIs
  async getMessages(chatId: string, params?: { page?: number; limit?: number }): Promise<{
    messages: Message[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalMessages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `/messages/chat/${chatId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await this.request<{
      messages: Message[];
      pagination: any;
    }>(endpoint);
    
    return response.data;
  }

  async editMessage(messageId: string, content: string): Promise<Message> {
    const response = await this.request<{ message: Message }>(`/messages/${messageId}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
    return response.data.message;
  }

  async deleteMessage(messageId: string): Promise<void> {
    await this.request(`/messages/${messageId}`, { method: 'DELETE' });
  }

  async addReaction(messageId: string, emoji: string): Promise<Message> {
    const response = await this.request<{ message: Message }>(`/messages/${messageId}/reaction`, {
      method: 'POST',
      body: JSON.stringify({ emoji }),
    });
    return response.data.message;
  }

  async removeReaction(messageId: string): Promise<Message> {
    const response = await this.request<{ message: Message }>(`/messages/${messageId}/reaction`, {
      method: 'DELETE',
    });
    return response.data.message;
  }

  async flagMessage(messageId: string, reason: string): Promise<Message> {
    const response = await this.request<{ message: Message }>(`/messages/${messageId}/flag`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    });
    return response.data.message;
  }

  // Contact API
  async sendContactMessage(contactData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ message: string }> {
    const response = await this.request<{ message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
    return response.data;
  }

  // Health check
  async healthCheck(): Promise<{ status: string; message: string; timestamp: string; environment: string }> {
    const response = await this.request<{
      status: string;
      message: string;
      timestamp: string;
      environment: string;
    }>('/health');
    return response.data;
  }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Export types
export type { User, Chat, Message, AuthResponse, ApiResponse };
