import type {ListingCardProps, BackendListing} from '../types/listing'

export function mapBackendListingToCardProps(listing: BackendListing): ListingCardProps {

  return {
    id: listing.id,
    title: listing.skin.name,
    image: listing.skin.image_url,
    weapon: listing.skin.weapon,
    price: listing.price,
    rarity:listing.skin.rarity,
  };
}