import { api } from "./axios";

interface ICreateOrderPayload {
  items: {
    product: string;
    quantity: number;
  }[];

  paymentMethod: "card" | "cash";

  shippingAddress: {
    id: string;
    label: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    isDefault: boolean;
    lat: number;
    lng: number;
  };
}

export interface IOrder {
  id: string;
  userId: string;
  paymentMethod: "card" | "cash";
  status: string;
  isPaid: boolean;

  items: {
    product: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    unit: string;
  }[];

  shippingAddress: {
    id: string;
    label: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    isDefault: boolean;
    lat: number;
    lng: number;
  };

  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;

  createdAt: string;
  updatedAt: string;

  statusHistory: {
    note: string;
    status: string;
    timestamp: string;
  }[];

  deliveryOtp: string;
  deliveryPartnerId: string | null;
  deliveryPartner: unknown | null;
  liveLocation: unknown | null;
}

interface ICreateOrderResponse {
  url?: string;
  order?: IOrder;
}

export const createOrder = async (
  data: ICreateOrderPayload,
): Promise<ICreateOrderResponse> => {
  const response = await api.post<ICreateOrderResponse>("/orders", data);

  return response.data;
};

export const getOrderById = async (orderId: string): Promise<IOrder> => {
  const response = await api.get<{ order: IOrder }>(`/orders/${orderId}`);

  return response.data.order;
};

export type TOrderStatus = "Placed" | "Out for Delivery" | "Delivered";

export const getOrders = async (status?: TOrderStatus): Promise<IOrder[]> => {
  const response = await api.get<{ orders: IOrder[] }>("/orders", {
    params: status ? { status } : {},
  });

  return response.data.orders;
};