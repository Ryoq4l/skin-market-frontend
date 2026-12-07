export interface BackendListing {
  id: string;
  price: number;
  status: string;
  skin: {
    id: string;
    name: string;
    weapon: string;
    image_url: string;
    rarity: string;
    minFloat: number;
    maxFloat: number;
  };
  sellerId: string;
  ownerId: string;
}

export interface ListingCardProps {
  id: string;
  price: number,
  title: string,
  image: string,
  rarity: string,
  weapon: string,
}