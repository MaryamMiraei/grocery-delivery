export interface IAddressPayload {
  address: string;
  city: string;
  isDefault: boolean;
  label: string;
  lat: number;
  lng: number;
  state: string;
  zip: string;
}

export interface IAddress extends IAddressPayload {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}
