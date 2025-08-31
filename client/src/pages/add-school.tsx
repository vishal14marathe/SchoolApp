import SchoolForm from "@/components/school-form";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AddSchool() {
  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden">
          <CardHeader className="px-6 py-8 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
            <h2 className="text-2xl font-semibold text-foreground">Add New School</h2>
            <p className="text-muted-foreground mt-2">
              Fill in the details to register a new educational institution
            </p>
          </CardHeader>
          <CardContent className="px-6 py-8">
            <SchoolForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
