"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { SeasonSelector } from "@/components/season-selector";
import {
  personalInfoSchema,
  visitDetailsSchema,
  additionalOptionsSchema,
  bookingFormSchema,
  FORM_STEPS,
} from "@/lib/booking-schema";
import type { BookingFormValues } from "@/lib/booking-schema";
import type { Season } from "@/lib/types";
import { trailsData, seasonDateRanges } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

function getSeasonDateRange(season: Season): { min: string; max: string } {
  const range = seasonDateRanges[season];
  const today = new Date();
  const currentYear = today.getFullYear();

  if (season === "winter") {
    
    const currentMonth = today.getMonth();
    if (currentMonth >= 11) {
      
      const minDate = new Date(currentYear, range.startMonth, range.startDay);
      const maxDate = new Date(currentYear + 1, range.endMonth, range.endDay);
      return {
        min: minDate.toISOString().split("T")[0],
        max: maxDate.toISOString().split("T")[0],
      };
    } else {
      
      const minDate = new Date(currentYear - 1, range.startMonth, range.startDay);
      const maxDate = new Date(currentYear, range.endMonth, range.endDay);
      return {
        min: minDate.toISOString().split("T")[0],
        max: maxDate.toISOString().split("T")[0],
      };
    }
  }

  const minDate = new Date(currentYear, range.startMonth, range.startDay);
  const maxDate = new Date(currentYear, range.endMonth, range.endDay);

  if (maxDate < today) {
    return {
      min: new Date(currentYear + 1, range.startMonth, range.startDay)
        .toISOString()
        .split("T")[0],
      max: new Date(currentYear + 1, range.endMonth, range.endDay)
        .toISOString()
        .split("T")[0],
    };
  }

  return {
    min: minDate.toISOString().split("T")[0],
    max: maxDate.toISOString().split("T")[0],
  };
}

export function BookingForm() {
  const [currentStep, setCurrentStep] = React.useState<number>(1);

  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false);

  const formRef = React.useRef<HTMLFormElement>(null);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      
      visitDate: "",
      groupSize: 2, 
      trailPreference: "",
      season: "summer",
      
      guideRequested: false,
      accommodation: "",
      specialRequests: "",
      agreeToTerms: false,

    },
    mode: "onTouched",
  });

  const stepSchemas = [
    personalInfoSchema,
    visitDetailsSchema,
    additionalOptionsSchema,
  ];

  const validateCurrentStep = async (): Promise<boolean> => {
    const values = form.getValues();
    const schema = stepSchemas[currentStep - 1];
    const result = schema.safeParse(values);

    if (!result.success) {
      const fieldNames = Object.keys(
        result.error.flatten().fieldErrors
      ) as string[];
      for (const name of fieldNames) {
        await form.trigger(name as keyof BookingFormValues);
      }
      return false;
    }
    return true;
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid && currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = (data: BookingFormValues) => {
    console.log("Booking submitted:", data);
    setIsSubmitted(true);
  };
  
  const progressPercent = (currentStep / 3) * 100;

  return (
    <section
      id="booking"
      className="bg-card py-20 md:py-28"
      aria-labelledby="booking-heading"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 text-center md:mb-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Plan Your Journey
          </p>
          <h2
            id="booking-heading"
            className="mt-2 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl text-balance"
          >
            Book a Visit
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
            Fill out the form below to plan your guided tour through the
            primeval forest of Bialowieza.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              {FORM_STEPS.map((step) => (
                <div
                  key={step.id}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors",
                    currentStep >= step.id
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                      currentStep >= step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {step.id}
                  </span>
                  <span className="hidden sm:inline">{step.title}</span>
                </div>
              ))}
            </div>
            <Progress value={progressPercent} className="h-1.5" />
          </div>

          <div className="rounded-lg border bg-background p-6 md:p-8">
            <Form {...form}>
              <form
                ref={formRef}
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                {currentStep === 1 && (
                  <div className="flex flex-col gap-4 animate-fade-in-up">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">
                              First Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Jan"
                                className="bg-card text-foreground"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground">
                              Last Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Kowalski"
                                className="bg-card text-foreground"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="jan@example.com"
                              className="bg-card text-foreground"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Phone
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+48123456789"
                              className="bg-card text-foreground"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="flex flex-col gap-4 animate-fade-in-up">
                    <FormField
                      control={form.control}
                      name="visitDate"
                      render={({ field }) => {
                        const selectedSeason =
                          (form.watch("season") as Season) || "summer";
                        const dateRange = getSeasonDateRange(selectedSeason);

                        return (
                          <FormItem>
                            <FormLabel className="text-foreground">
                              Visit Date ({selectedSeason})
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="date"
                                className="bg-card text-foreground"
                                min={dateRange.min}
                                max={dateRange.max}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        );
                      }}
                    />

                    <FormField
                      control={form.control}
                      name="groupSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            {"Group Size: "}
                            <span className="font-bold text-primary">
                              {field.value}
                            </span>
                          </FormLabel>
                          <FormControl>
                            <Slider
                              min={1}
                              max={20}
                              step={1}
                              value={[field.value]}
                              onValueChange={(vals) =>
                                field.onChange(vals[0])
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="trailPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Preferred Trail
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="bg-card text-foreground">
                                <SelectValue placeholder="Select a trail" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {trailsData.map((trail) => (
                                <SelectItem key={trail.id} value={trail.id}>
                                  {trail.name} ({trail.lengthKm} km)
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="season"
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Season
                          </FormLabel>
                          <FormControl>
                            <SeasonSelector
                              value={field.value as Season}
                              onChange={field.onChange}
                              error={fieldState.error?.message}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="flex flex-col gap-4 animate-fade-in-up">
                    <FormField
                      control={form.control}
                      name="guideRequested"
                      render={({ field }) => (
                        <FormItem className="flex items-center justify-between rounded-md border bg-card px-4 py-3">
                          <FormLabel className="cursor-pointer text-foreground">
                            Request a Forest Guide
                          </FormLabel>
                          <FormControl>
                            <Switch
                              checked={field.value as boolean}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="accommodation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Accommodation
                          </FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value as string}
                          >
                            <FormControl>
                              <SelectTrigger className="bg-card text-foreground">
                                <SelectValue placeholder="Select accommodation" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="none">
                                No Accommodation
                              </SelectItem>
                              <SelectItem value="campsite">
                                Forest Campsite
                              </SelectItem>
                              <SelectItem value="guesthouse">
                                Park Guesthouse
                              </SelectItem>
                              <SelectItem value="hotel">
                                Nearby Hotel
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="specialRequests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground">
                            Special Requests
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Any dietary needs, accessibility requirements, or other requests..."
                              className="resize-none bg-card text-foreground"
                              rows={3}
                              value={field.value as string}
                              onChange={field.onChange}
                              onBlur={field.onBlur}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />


                    <FormField
                      control={form.control}
                      name="agreeToTerms"
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <div className="flex items-center gap-2">
                            <FormControl>
                              <Switch
                                checked={field.value as boolean}
                                onCheckedChange={field.onChange}
                              />
                            </FormControl>
                            <FormLabel className="cursor-pointer text-sm text-foreground">
                              I agree to the terms and conditions
                            </FormLabel>
                          </div>
                          {fieldState.error && (
                            <p className="text-sm font-medium text-destructive">
                              {fieldState.error.message}
                            </p>
                          )}
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrev}
                    disabled={currentStep === 1}
                    className="transition-transform active:scale-95 bg-transparent"
                  >
                    Previous
                  </Button>

                  {currentStep < 3 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="transition-transform active:scale-95"
                    >
                      Next Step
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      className="transition-transform active:scale-95"
                    >
                      Submit Booking
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>

      <Dialog open={isSubmitted} onOpenChange={setIsSubmitted}>
        <DialogContent className="bg-background text-center">
          <DialogHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="font-serif text-2xl text-foreground">
              Booking Confirmed!
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Your visit to Bialowieza National Park has been booked
              successfully. You will receive a confirmation email shortly.
            </DialogDescription>
          </DialogHeader>
          <Button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              form.reset();
            }}
            className="mx-auto"
          >
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
