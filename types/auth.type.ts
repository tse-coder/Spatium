export type User = {
  id: string; // Supabase auth id
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;

  createdAt: string;
};

export type FriendRequest = {
  id: string;

  senderId: string;
  receiverId: string;

  status: "pending" | "accepted" | "rejected";

  createdAt: string;
};

export type Friendship = {
  id: string;

  userId: string;
  friendId: string;

  createdAt: string;
};

export type AuthCredentials = {
  email: string;
  password: string;
};

export type SignupCredentials = AuthCredentials & {
  firstName?: string;
  lastName?: string;
  redirectTo?: string;
};

export type GoogleOAuthParams = {
  redirectTo: string;
};