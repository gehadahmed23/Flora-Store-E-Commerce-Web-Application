// models/iuser.ts
export interface IUser {
  id?: string;
  userName: string;
  email: string;
  password?: string;
  nationalId?: string;
  role: 'admin' | 'user';
  avatar?: string;
  token?: string;
}
