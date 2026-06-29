export interface RsvpeEntry {
  firstName: string;
  lastName: string;
  email: string;
  isAttending: boolean;
  timestamp: string;
}

export interface RegistryItem {
  id: string;
  name: string;
  category: string;
  price: string;
  isPurchased: boolean;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  description: string;
}
