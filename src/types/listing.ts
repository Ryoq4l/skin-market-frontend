export interface BackendListing {
  id: string;
  price: number;
  skin: {
    name: string;
    weapon: string;
    image_url: string;
    rarity: string;
  };
  float_value?: number | null;
}

export interface ListingCardProps {
  id: string;
  price: number;
  title: string;
  image: string;
  rarity: string;
  float?: number | null;
}
