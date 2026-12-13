"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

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
import {
  financePartnerEnquirySchema,
  type FinancePartnerEnquiryInput,
} from "@/lib/validations/finance-partner";

export function FinancePartnerForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FinancePartnerEnquiryInput>({
    resolver: zodResolver(financePartnerEnquirySchema),
    defaultValues: {
      company_name: "",
      contact_name: "",
      email: "",
      phone: "",
      website: "",
      partnership_type: "broker",
      annual_volume: "",
      countries: ["United Kingdom"],
      message: "",
      company_website: "",
    },
  });

  const countriesValue = watch("countries")?.[0] ?? "United Kingdom";

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    setSuccess(false);

    const response = await fetch("/api/finance-partners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;
      setServerError(payload?.error ?? "Unable to submit your application.");
      return;
    }

    setSuccess(true);
    reset();
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Company name" error={errors.company_name?.message}>
          <Input {...register("company_name")} />
        </Field>
        <Field label="Contact name" error={errors.contact_name?.message}>
          <Input {...register("contact_name")} />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Work email" error={errors.email?.message}>
          <Input {...register("email")} type="email" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <Input {...register("phone")} />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Website (optional)" error={errors.website?.message}>
          <Input {...register("website")} placeholder="https://" />
        </Field>
        <Field
          label="Partnership type"
          error={errors.partnership_type?.message}
        >
          <Controller
            control={control}
            name="partnership_type"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  if (value) field.onChange(value);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="broker">Broker</SelectItem>
                  <SelectItem value="lender">Lender</SelectItem>
                  <SelectItem value="aggregator">Aggregator</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Primary country" error={errors.countries?.message}>
          <Select
            value={countriesValue}
            onValueChange={(value) => {
              if (value) setValue("countries", [value]);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="United Kingdom">United Kingdom</SelectItem>
              <SelectItem value="Ireland">Ireland</SelectItem>
              <SelectItem value="United Arab Emirates">
                United Arab Emirates
              </SelectItem>
              <SelectItem value="India">India</SelectItem>
              <SelectItem value="Singapore">Singapore</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field
          label="Annual volume (optional)"
          error={errors.annual_volume?.message}
        >
          <Input {...register("annual_volume")} placeholder="e.g. £10m–£50m" />
        </Field>
      </div>
      <Field label="Message (optional)" error={errors.message?.message}>
        <Textarea {...register("message")} rows={5} />
      </Field>

      <div className="absolute -left-[9999px] opacity-0" aria-hidden>
        <Label htmlFor="fp_company_website">Company website</Label>
        <Input
          id="fp_company_website"
          tabIndex={-1}
          autoComplete="off"
          {...register("company_website")}
        />
      </div>

      {serverError ? (
        <p className="text-sm text-destructive">{serverError}</p>
      ) : null}
      {success ? (
        <p className="text-sm text-[var(--brand-accent)]">
          Application received. Our partnerships team will follow up.
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="min-w-44">
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" /> Submitting
          </>
        ) : (
          "Submit application"
        )}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
