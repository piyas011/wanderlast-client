export interface Destination {
  name: string;
  location: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  badge?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  message: string;
  rating: number;
  image: string;
}
