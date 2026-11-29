export interface ILoginData {
  email: string;
  password: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  addresses: unknown[];
  avatar: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface ILoginResponse {
  token: string;
  user: IUser;
}
