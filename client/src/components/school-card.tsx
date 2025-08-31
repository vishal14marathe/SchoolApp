import { type School } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  return (
    <Card 
      className="school-card overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
      data-testid={`card-school-${school.id}`}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={school.image}
          alt={`${school.name} campus`}
          className="w-full h-full object-cover transition-transform duration-200 hover:scale-105"
          data-testid={`img-school-${school.id}`}
        />
      </div>
      <CardContent className="p-4">
        <h3 
          className="font-semibold text-foreground text-lg mb-2 line-clamp-2"
          data-testid={`text-name-${school.id}`}
        >
          {school.name}
        </h3>
        <p 
          className="text-muted-foreground text-sm mb-1 line-clamp-2"
          data-testid={`text-address-${school.id}`}
        >
          {school.address}
        </p>
        <p 
          className="text-muted-foreground text-sm mb-3"
          data-testid={`text-city-${school.id}`}
        >
          {school.city}, {school.state}
        </p>
        <div className="flex items-center justify-between">
          <Badge 
            variant="secondary" 
            className="text-xs"
            data-testid={`badge-type-${school.id}`}
          >
            CBSE
          </Badge>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-primary hover:text-primary/80 h-auto p-0"
            data-testid={`button-details-${school.id}`}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
