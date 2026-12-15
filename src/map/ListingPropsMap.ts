import type {ListingCardProps, BackendListing} from '../types/listing'

export function mapBackendListingToCardProps(listing: BackendListing): ListingCardProps {

  return {
    id: listing.id,
    title: listing.skin.name,
    image: listing.skin.image_url,
    price: listing.price,
    rarity: listing.skin.rarity,
    float: listing.float_value,
  };
}