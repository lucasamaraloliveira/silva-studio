
export interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  price?: string;
  details?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}

export interface StoreLocation {
  city: string;
  address: string;
  phone: string;
}
