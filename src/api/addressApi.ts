import type { IAddress, IAddressPayload } from "../types/address";
import { api } from "./axios";

// Get all addresses
export const getAddresses = async (): Promise<IAddress[]> => {
  const { data } = await api.get("/addresses");

  return data.addresses;
};

// Create address
export const createAddress = async (
  addressData: IAddressPayload,
): Promise<IAddress> => {
  const { data } = await api.post<IAddress>("/addresses", addressData);

  return data;
};

// Update address
export const updateAddress = async (
  id: string,
  addressData: Partial<IAddressPayload>,
): Promise<IAddress> => {
  const { data } = await api.patch<IAddress>(`/addresses/${id}`, addressData);

  return data;
};

// Delete address
export const deleteAddress = async (id: string): Promise<void> => {
  await api.delete(`/addresses/${id}`);
};
