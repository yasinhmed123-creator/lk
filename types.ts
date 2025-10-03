
export interface User {
  id: string;
  name: string;
  city: string;
  profilePhotoUrl: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  imageUrl: string;
  sellerId: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  messages: Message[];
}
