import { Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  id: string;
  title: string;
  provider: string;
  category: string;
  rating: number;
  reviewCount: number;
  price: string;
  location: string;
  image: string;
}

const ServiceCard = ({
  id,
  title,
  provider,
  category,
  rating,
  reviewCount,
  price,
  location,
  image,
}: ServiceCardProps) => (
  <Link
    to={`/services/${id}`}
    className="group overflow-hidden rounded-2xl border bg-card shadow-soft transition-all hover:shadow-hover hover:-translate-y-1"
  >
    <div className="aspect-[16/10] overflow-hidden bg-secondary">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition-transform group-hover:scale-105"
      />
    </div>
    <div className="p-5">
      <Badge variant="secondary" className="mb-2 text-xs">{category}</Badge>
      <h3 className="font-semibold text-foreground line-clamp-1">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">by {provider}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-warning text-warning" />
          <span className="font-medium text-foreground">{rating}</span>
          <span className="text-muted-foreground">({reviewCount})</span>
        </div>
        <span className="font-semibold text-primary">{price}</span>
      </div>
      <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
        <MapPin className="h-3 w-3" />
        {location}
      </div>
    </div>
  </Link>
);

export default ServiceCard;
