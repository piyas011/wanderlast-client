"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Plus, X, CheckCircle } from "lucide-react"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const packageFormSchema = z.object({
  destinationName: z.string().min(1, "Destination name is required"),
  country: z.string().min(1, "Country is required"),
  category: z.string().min(1, "Please select a category"),
  price: z
    .string()
    .min(1, "Price is required")
    .refine((val) => !isNaN(Number(val)), {
      message: "Please enter a valid price",
    })
    .refine((val) => Number(val) >= 1, {
      message: "Price must be at least 1",
    }),
  duration: z.string().min(1, "Duration is required"),
  departureDate: z.string().min(1, "Departure date is required"),
  imageUrl: z
    .string()
    .min(1, "Image URL is required")
    .url("Please enter a valid URL"),
  description: z.string().min(1, "Description is required"),
})

type PackageFormValues = z.infer<typeof packageFormSchema>

const defaultValues: PackageFormValues = {
  destinationName: "",
  country: "",
  category: "",
  price: "",
  duration: "",
  departureDate: "",
  imageUrl: "",
  description: "",
}

function FormField({
  id,
  label,
  children,
  error,
  className,
}: {
  id?: string
  label: string
  children: React.ReactNode
  error?: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} className="text-xs text-muted-foreground font-medium leading-none">
        {label}
      </Label>
      <div className="relative">{children}</div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

export default function AddDestinationsPage() {
  const [success, setSuccess] = useState(false)

  const form = useForm<PackageFormValues>({
    resolver: zodResolver(packageFormSchema),
    defaultValues,
  })

  const { register, handleSubmit, formState } = form
  const { errors, isSubmitting } = formState

  const onSubmit = async () => {
    setSuccess(false)
    try {
      // Simulate an API request to create the travel package.
      await new Promise((resolve) => setTimeout(resolve, 1500))
      // TODO: POST `values` to your API endpoint here.
      setSuccess(true)
      form.reset()
    } finally {
      // `isSubmitting` is reset automatically by react-hook-form.
    }
  }

  const onCancel = () => {
    form.reset()
    setSuccess(false)
  }

  return (
    <div className="min-h-screen bg-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      {!success ? (
        <>
          <h1 className="mb-2 text-2xl font-bold text-foreground tracking-tight sm:text-3xl">
            Add New Travel Package
          </h1>
          <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
            Create and publish a new travel package for your customers.
          </p>

          <div className="max-w-2xl mx-auto">
            <Card className="shadow-sm">
              <CardContent className="p-6 sm:p-8">
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6"
                >
                  <FormField
                    id="destinationName"
                    label="Destination Name"
                    error={errors.destinationName?.message}
                    className="sm:col-span-2"
                  >
                    <Input
                      id="destinationName"
                      placeholder="Bali Paradise"
                      {...register("destinationName")}
                      className="bg-muted"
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
                      className="bg-muted"
                    />
                  </FormField>

                  <FormField
                    id="category"
                    label="Category"
                    error={errors.category?.message}
                  >
                    <Select
                      onValueChange={(val) =>
                        form.setValue("category", val ?? "")
                      }
                      value={form.getValues("category")}
                    >
                      <SelectTrigger id="category" className="bg-muted">
                        <SelectValue>Select a category</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Beach">Beach</SelectItem>
                        <SelectItem value="Mountain">Mountain</SelectItem>
                        <SelectItem value="Adventure">Adventure</SelectItem>
                        <SelectItem value="Cultural">Cultural</SelectItem>
                        <SelectItem value="City Tour">City Tour</SelectItem>
                        <SelectItem value="Wildlife">Wildlife</SelectItem>
                        <SelectItem value="Historical">Historical</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField
                    id="price"
                    label="Price (USD)"
                    error={errors.price?.message}
                  >
                    <Input
                      id="price"
                      type="number"
                      min={1}
                      placeholder="e.g. 1299"
                      {...register("price")}
                      className="bg-muted"
                    />
                  </FormField>

                  <FormField
                    id="duration"
                    label="Duration"
                    error={errors.duration?.message}
                  >
                    <Input
                      id="duration"
                      placeholder="e.g. 7 Days/5 Nights"
                      {...register("duration")}
                      className="bg-muted"
                    />
                  </FormField>

                  <FormField
                    id="departureDate"
                    label="Departure Date"
                    error={errors.departureDate?.message}
                    className="sm:col-span-2"
                  >
                    <Input
                      id="departureDate"
                      type="date"
                      {...register("departureDate")}
                      className="bg-muted"
                    />
                  </FormField>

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
                      className="bg-muted"
                    />
                  </FormField>

                  <FormField
                    id="description"
                    label="Description"
                    error={errors.description?.message}
                    className="sm:col-span-2"
                  >
                    <Textarea
                      id="description"
                      placeholder="Describe the travel experience..."
                      {...register("description")}
                      className="bg-muted min-h-[140px]"
                    />
                  </FormField>
                </form>

                <Separator className="my-6" />

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    onClick={onCancel}
                    className="border-destructive text-destructive hover:bg-destructive/10"
                  >
                    <X className="mr-2 h-4 w-4" /> Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-cyan-600 text-white hover:bg-cyan-700"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Plus className="mr-2 h-4 w-4 animate-spin" />
                        Adding...
                      </span>
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Travel Package
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center text-center py-20">
          <div className="mb-4 p-3 rounded-full bg-green-100 text-green-600">
            <CheckCircle className="h-8 w-8" />
          </div>
          <h2 className="mb-2 text-xl font-bold text-foreground">
            Package Added
          </h2>
          <p className="mb-6 text-muted-foreground">
            Your travel package has been created successfully.
          </p>
          <Button
            type="button"
            onClick={onCancel}
            className="bg-cyan-600 text-white hover:bg-cyan-700"
          >
            Add Another Package
          </Button>
        </div>
      )}
    </div>
  )
}
