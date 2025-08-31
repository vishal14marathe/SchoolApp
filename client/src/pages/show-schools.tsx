import { useQuery } from "@tanstack/react-query";
import { type School } from "@shared/schema";
import SchoolCard from "@/components/school-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, School as SchoolIcon, Plus } from "lucide-react";
import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

export default function ShowSchools() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: schools = [], isLoading, error } = useQuery<School[]>({
    queryKey: ['/api/schools'],
  });

  const filteredSchools = useMemo(() => {
    if (!searchQuery) return schools;
    
    const query = searchQuery.toLowerCase();
    return schools.filter(school => 
      school.name.toLowerCase().includes(query) ||
      school.city.toLowerCase().includes(query) ||
      school.state.toLowerCase().includes(query) ||
      school.address.toLowerCase().includes(query)
    );
  }, [schools, searchQuery]);

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <SchoolIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Failed to Load Schools</h3>
          <p className="text-muted-foreground">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Educational Institutions</h2>
              <p className="text-muted-foreground mt-2">Discover premier schools and institutions</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                <Input
                  type="text"
                  placeholder="Search schools..."
                  className="pl-10 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              <Badge 
                variant="secondary" 
                className="px-3 py-1"
                data-testid="text-school-count"
              >
                {filteredSchools.length} Schools
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Schools Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            ))}
          </div>
        ) : filteredSchools.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSchools.map((school) => (
                <SchoolCard key={school.id} school={school} />
              ))}
            </div>
            
            {/* Load More Section */}
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                data-testid="button-load-more"
              >
                Load More Schools
              </Button>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="text-center py-16" data-testid="empty-state">
            <SchoolIcon className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? "No Schools Found" : "No Schools Added Yet"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery 
                ? `No schools match "${searchQuery}". Try a different search term.`
                : "Start by adding your first school to the database"
              }
            </p>
            <Link href="/add-school">
              <Button data-testid="button-add-first-school">
                <Plus className="mr-2 h-4 w-4" />
                Add First School
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
