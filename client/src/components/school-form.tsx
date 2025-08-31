import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSchoolSchema, type InsertSchool } from "@shared/schema";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import FileUpload from "./file-upload";
import { Loader2 } from "lucide-react";

const schoolFormSchema = insertSchoolSchema.extend({
  email_id: z.string().email("Please enter a valid email address"),
  contact: z.string().regex(/^\d{10}$/, "Contact number must be 10 digits"),
});

type SchoolFormData = z.infer<typeof schoolFormSchema>;

export default function SchoolForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const form = useForm<SchoolFormData>({
    resolver: zodResolver(schoolFormSchema),
    defaultValues: {
      name: "",
      address: "",
      city: "",
      state: "",
      contact: "",
      email_id: "",
      image: "",
    },
  });

  const createSchoolMutation = useMutation({
    mutationFn: async (data: SchoolFormData & { file?: File }) => {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('address', data.address);
      formData.append('city', data.city);
      formData.append('state', data.state);
      formData.append('contact', data.contact);
      formData.append('email_id', data.email_id);
      
      if (data.file) {
        formData.append('image', data.file);
      } else {
        formData.append('image', data.image);
      }

      const response = await fetch('/api/schools', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create school');
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "School Added Successfully!",
        description: "The school has been registered and added to the database.",
      });
      form.reset();
      setSelectedFile(null);
      queryClient.invalidateQueries({ queryKey: ['/api/schools'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SchoolFormData) => {
    if (!selectedFile && !data.image) {
      form.setError("image", { message: "School image is required" });
      return;
    }
    
    createSchoolMutation.mutate({ ...data, file: selectedFile || undefined });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-add-school">
      {/* School Name */}
      <div className="space-y-2">
        <Label htmlFor="name">School Name *</Label>
        <Input
          id="name"
          data-testid="input-school-name"
          {...form.register("name")}
          className="w-full"
          placeholder="Enter school name"
        />
        {form.formState.errors.name && (
          <p className="text-destructive text-sm" data-testid="text-name-error">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="address">Address *</Label>
        <Textarea
          id="address"
          data-testid="input-address"
          {...form.register("address")}
          className="w-full resize-none"
          rows={3}
          placeholder="Enter complete address"
        />
        {form.formState.errors.address && (
          <p className="text-destructive text-sm" data-testid="text-address-error">
            {form.formState.errors.address.message}
          </p>
        )}
      </div>

      {/* City and State */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            data-testid="input-city"
            {...form.register("city")}
            placeholder="Enter city"
          />
          {form.formState.errors.city && (
            <p className="text-destructive text-sm" data-testid="text-city-error">
              {form.formState.errors.city.message}
            </p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="state">State *</Label>
          <Input
            id="state"
            data-testid="input-state"
            {...form.register("state")}
            placeholder="Enter state"
          />
          {form.formState.errors.state && (
            <p className="text-destructive text-sm" data-testid="text-state-error">
              {form.formState.errors.state.message}
            </p>
          )}
        </div>
      </div>

      {/* Contact and Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="contact">Contact Number *</Label>
          <Input
            id="contact"
            data-testid="input-contact"
            {...form.register("contact")}
            placeholder="Enter 10-digit contact number"
            type="tel"
          />
          {form.formState.errors.contact && (
            <p className="text-destructive text-sm" data-testid="text-contact-error">
              {form.formState.errors.contact.message}
            </p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email_id">Email Address *</Label>
          <Input
            id="email_id"
            data-testid="input-email"
            {...form.register("email_id")}
            placeholder="Enter email address"
            type="email"
          />
          {form.formState.errors.email_id && (
            <p className="text-destructive text-sm" data-testid="text-email-error">
              {form.formState.errors.email_id.message}
            </p>
          )}
        </div>
      </div>

      {/* Image Upload */}
      <FileUpload
        onFileSelect={(file) => {
          setSelectedFile(file);
          if (file) {
            form.clearErrors("image");
          }
        }}
        error={form.formState.errors.image?.message}
      />

      {/* Submit Button */}
      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            form.reset();
            setSelectedFile(null);
          }}
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={createSchoolMutation.isPending}
          data-testid="button-submit"
        >
          {createSchoolMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Adding School...
            </>
          ) : (
            "Add School"
          )}
        </Button>
      </div>
    </form>
  );
}
