import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, MapPin, Maximize } from "lucide-react";
import { formatPrice, propertyPath, type Property } from "../lib/properties";

export function PropertyCard({ property, description = false }: { property: Property; description?: boolean }) {
  const [photo] = property.photos;
  return <article className="property-card">
    <Link href={propertyPath(property)} className="property-cover" aria-label={`View ${property.name}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 94vw, (max-width: 950px) 46vw, 31vw" />
      <span className="property-type">{property.type}</span>
      <span className="property-arrow"><ArrowUpRight size={21} aria-hidden /></span>
    </Link>
    <div className="property-info">
      <p className="property-location"><MapPin size={13} aria-hidden />{property.location}</p>
      <h3><Link href={propertyPath(property)}>{property.name}</Link></h3>
      {description && <p className="property-description">{property.short}</p>}
      <p className="property-price"><small>Illustrative price</small> {formatPrice(property.price)}</p>
      <div className="property-facts"><span><BedDouble size={15} aria-hidden /> {property.bedrooms} beds</span><span><Maximize size={14} aria-hidden /> {property.area.toLocaleString("en-AE")} sq ft</span></div>
    </div>
  </article>;
}
