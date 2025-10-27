export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  profile?: Profile;
}

export interface Profile {
  id: string;
  userId: string;
  bio?: string;
  avatar?: string;
  phoneNumber?: string;
  address?: string;
  birthDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}