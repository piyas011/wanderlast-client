"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, X, CheckCircle, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Form validation schema
const destinationSchema = z.object({
  name: z.string().min(1, "Destination name is required"),
  country: z.string().min(1, "Country is required"),
  location: z.string().min(1, "Location is required"),
  imageUrl: z.string().url("Enter a valid image URL"),
  badge: z.string().min(1, "Please select a badge"),
  rating: z.coerce.number().min(0).max(5),
  reviewCount: z.coerce.number().min(0),
  duration: z.string().min(1, "Duration is required"),
  overview: z.string().min(1, "Overview is required"),
  highlights: z
    .array(
      z.object({
        value: z.string().min(1, "Highlight cannot be empty"),
      }),
    )
    .min(1, "Add at least one highlight"),
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  priceUnit: z.string().min(1, "Price unit is required"),
  availableDate: z.string().min(1, "Available date is required"),
  includedFacilities: z
    .array(
      z.object({
        value: z.string().min(1, "Facility cannot be empty"),
      }),
    )
    .min(1, "Add at least one facility"),
});

type DestinationFormValues = z.infer<typeof destinationSchema>;

// Default form values
const defaultValues: DestinationFormValues = {
  name: "",
  country: "",
  location: "",
  imageUrl: "",
  badge: "",
  rating: 0,
  reviewCount: 0,
  duration: "",
  overview: "",
  highlights: [{ value: "" }],
  price: 0,
  priceUnit: "per person",
  availableDate: "",
  includedFacilities: [{ value: "" }],
};

// Reusable form field
function FormField({
  id,
  label,
  children,
  error,
  className,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export default function AddDestinationsPage() {
  const [success, setSuccess] = useState(false);

  const form = useForm<
    z.input<typeof destinationSchema>,
    unknown,
    DestinationFormValues
  >({
    resolver: zodResolver(destinationSchema),
    defaultValues,
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  // Dynamic highlights fields
  const {
    fields: highlightFields,
    append: addHighlight,
    remove: removeHighlight,
  } = useFieldArray({
    control,
    name: "highlights",
  });

  // Dynamic facilities fields
  const {
    fields: facilityFields,
    append: addFacility,
    remove: removeFacility,
  } = useFieldArray({
    control,
    name: "includedFacilities",
  });

  // Submit form
  const onSubmit = async (values: DestinationFormValues) => {
    setSuccess(false);

    // Convert array objects into string arrays
    const destinationData = {
      ...values,
      highlights: values.highlights.map((item) => item.value),
      includedFacilities: values.includedFacilities.map((item) => item.value),
    };

    console.log("Destination Data:", destinationData);

    try {
      // এখানে পরবর্তীতে API POST request যুক্ত করবে
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess(true);
      reset();
    } catch (error) {
      console.error("Failed to add destination:", error);
    }
  };

  const onCancel = () => {
    reset();
    setSuccess(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="mb-4 rounded-full bg-green-100 p-4 text-green-600">
          <CheckCircle className="h-10 w-10" />
        </div>

        <h2 className="text-2xl font-bold">Destination Added!</h2>

        <p className="mt-2 text-muted-foreground">
          Destination has been created successfully.
        </p>

        <Button onClick={onCancel} className="mt-6">
          <Plus className="mr-2 h-4 w-4" />
          Add Another Destination
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Add New Destination
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Add all the information about your travel destination.
          </p>
        </div>

        <Card>
          <CardContent className="p-5 sm:p-8">
            <form
              id="destination-form"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-8"
            >
              {/* Basic Information */}
              <section className="space-y-5">
                <h2 className="text-lg font-semibold">Basic Information</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="name"
                    label="Destination Name"
                    error={errors.name?.message}
                  >
                    <Input
                      id="name"
                      placeholder="Bali Paradise"
                      {...register("name")}
                    />
                  </FormField>

                  <FormField
                    id="country"
                    label="Country"
                    error={errors.country?.message}
                  >
                    <Input
                      id="country"
                      placeholder="Indonesia"
                      {...register("country")}
                    />
                  </FormField>

                  <FormField
                    id="location"
                    label="Location"
                    error={errors.location?.message}
                  >
                    <Input
                      id="location"
                      placeholder="Ubud, Bali"
                      {...register("location")}
                    />
                  </FormField>

                  <FormField
                    id="badge"
                    label="Destination Badge"
                    error={errors.badge?.message}
                  >
                    <Select
                      value={watch("badge")}
                      onValueChange={(value) =>
                        setValue("badge", value ?? "", {
                          shouldValidate: true,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select badge" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="Popular">Popular</SelectItem>
                        <SelectItem value="Featured">Featured</SelectItem>
                        <SelectItem value="Best Seller">Best Seller</SelectItem>
                        <SelectItem value="Trending">Trending</SelectItem>
                        <SelectItem value="Hot Deal">Hot Deal</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField
                    id="rating"
                    label="Rating (0 - 5)"
                    error={errors.rating?.message}
                  >
                    <Input
                      id="rating"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      {...register("rating")}
                    />
                  </FormField>

                  <FormField
                    id="reviewCount"
                    label="Review Count"
                    error={errors.reviewCount?.message}
                  >
                    <Input
                      id="reviewCount"
                      type="number"
                      min="0"
                      {...register("reviewCount")}
                    />
                  </FormField>
                </div>
              </section>

              <Separator />

              {/* Image and Travel Details */}
              <section className="space-y-5">
                <h2 className="text-lg font-semibold">
                  Image & Travel Details
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="imageUrl"
                    label="Image URL"
                    error={errors.imageUrl?.message}
                    className="sm:col-span-2"
                  >
                    <Input
                      id="imageUrl"
                      type="url"
                      placeholder="https://example.com/image.jpg"
                      {...register("imageUrl")}
                    />
                  </FormField>

                  <FormField
                    id="duration"
                    label="Duration"
                    error={errors.duration?.message}
                  >
                    <Input
                      id="duration"
                      placeholder="7 Days / 6 Nights"
                      {...register("duration")}
                    />
                  </FormField>

                  <FormField
                    id="availableDate"
                    label="Available Date"
                    error={errors.availableDate?.message}
                  >
                    <Input
                      id="availableDate"
                      type="date"
                      {...register("availableDate")}
                    />
                  </FormField>
                </div>
              </section>

              <Separator />

              {/* Price Information */}
              <section className="space-y-5">
                <h2 className="text-lg font-semibold">Price Information</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="price"
                    label="Price"
                    error={errors.price?.message}
                  >
                    <Input
                      id="price"
                      type="number"
                      min="1"
                      placeholder="1299"
                      {...register("price")}
                    />
                  </FormField>

                  <FormField
                    id="priceUnit"
                    label="Price Unit"
                    error={errors.priceUnit?.message}
                  >
                    <Input
                      id="priceUnit"
                      placeholder="per person"
                      {...register("priceUnit")}
                    />
                  </FormField>
                </div>
              </section>

              <Separator />

              {/* Overview */}
              <section className="space-y-5">
                <h2 className="text-lg font-semibold">Destination Overview</h2>

                <FormField
                  id="overview"
                  label="Overview"
                  error={errors.overview?.message}
                >
                  <Textarea
                    id="overview"
                    rows={5}
                    placeholder="Write about this destination..."
                    {...register("overview")}
                  />
                </FormField>
              </section>

              <Separator />

              {/* Highlights */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">Highlights</h2>
                    <p className="text-sm text-muted-foreground">
                      Add destination highlights.
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addHighlight({ value: "" })}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add
                  </Button>
                </div>

                {highlightFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      placeholder={`Highlight ${index + 1}`}
                      {...register(`highlights.${index}.value`)}
                    />

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={highlightFields.length === 1}
                      onClick={() => removeHighlight(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                {errors.highlights?.root?.message && (
                  <p className="text-xs text-destructive">
                    {errors.highlights.root.message}
                  </p>
                )}
              </section>

              <Separator />

              {/* Included Facilities */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">
                      Included Facilities
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Add facilities included in the package.
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addFacility({ value: "" })}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add
                  </Button>
                </div>

                {facilityFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <Input
                      placeholder={`Facility ${index + 1}`}
                      {...register(`includedFacilities.${index}.value`)}
                    />

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={facilityFields.length === 1}
                      onClick={() => removeFacility(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                {errors.includedFacilities?.root?.message && (
                  <p className="text-xs text-destructive">
                    {errors.includedFacilities.root.message}
                  </p>
                )}
              </section>
            </form>

            <Separator className="my-6" />

            {/* Form Actions */}
            <div className="flex flex-wrap justify-end gap-3">
              <Button type="button" variant="outline" onClick={onCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>

              <Button
                type="submit"
                form="destination-form"
                disabled={isSubmitting}
              >
                <Plus className="mr-2 h-4 w-4" />
                {isSubmitting ? "Adding..." : "Add Destination"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
