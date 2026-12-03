export type Destination = {
  _id?: string;
  name: string;
  country: string;
  location: string;
  imageUrl: string;
  badge: string;
  rating: number;
  reviewCount: number;
  duration: string;
  overview: string;
  highlights: string[];
  price: number;
  priceUnit: string;
  availableDate: string;
  includedFacilities: string[];
};
export type Destinations = Destination[];

export interface Testimonial {
  name: string;
  role: string;
  message: string;
  rating: number;
  image: string;
}
