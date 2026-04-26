export type NotificationType = 'friend_request' | 'friend_accept' | 'memory_shared' | 'system';

export type Notification = {
  id: string;
  senderId?: string;
  receiverId: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
};
