export interface OrderInformation {
  id?: string | number;
  name: string;
  address: {
    street: string;
    city: string;
  }
  orders: Order[]
}

export interface Order {
  productName: string;
  items: Item[];
}

export interface Item {
  sku: string;
  quantity: number;
}
