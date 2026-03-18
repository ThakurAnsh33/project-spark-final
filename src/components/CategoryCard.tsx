import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  count: number;
  to: string;
}

const CategoryCard = ({ icon: Icon, title, count, to }: CategoryCardProps) => (
  <Link
    to={to}
    className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 shadow-soft transition-all hover:shadow-hover hover:-translate-y-1"
  >
    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
      <Icon className="h-7 w-7" />
    </div>
    <h3 className="font-semibold text-foreground">{title}</h3>
    <p className="text-sm text-muted-foreground">{count}+ providers</p>
  </Link>
);

export default CategoryCard;
