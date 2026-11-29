import type { ILoginData, ILoginResponse } from "../types/auth";
import { api } from "./axios";

export const loginApi = async (
  loginData: ILoginData,
): Promise<ILoginResponse> => {
  const response = await api.post<ILoginResponse>("/auth/login", loginData);

  return response.data;
};
