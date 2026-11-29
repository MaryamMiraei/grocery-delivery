import { api } from "./axios";

export const signup = async (userData: ISignupData) => {
  const response = await api.post("/auth/register", userData);

  return response.data;
};
