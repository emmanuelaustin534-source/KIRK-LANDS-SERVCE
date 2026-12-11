"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { FormField, inputClass, textareaClass } from "@/components/forms/FormField";
import { quoteSchema, submitToFormspree, type QuoteValues } from "@/lib/forms";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { fleet } from "@/data/fleet";

type Status = "idle" | "loading" | "success" | "error";

export function QuoteForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: { service: "", vehicle: "" },
  });

  const onSubmit = async (values: QuoteValues) => {
    if (values._gotcha) {
      setStatus("success");
      return;
    }
    setStatus("loading");
    setErrorText("");
    const result = await submitToFormspree(siteConfig.formspreeId, {
      ...values,
      _subject: `Quote request: ${values.service} on ${values.date}`,
    });
    if (result.ok) {
      setStatus("success");
      toast("success", "Thank you. Your quote request has been sent.");
      reset();
      return;
    }
    const message =
      result.reason === "not-configured"
        ? `The form is not connected yet. Please call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`
        : `We could not send your request. Please try again, call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`;
    setErrorText(message);
    setStatus("error");
    toast("error", "Request not sent. See the note below the form.");
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-success/20 bg-success-bg p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Quote request sent</h3>
        <p className="mt-2 text-ink-muted">Thank you. We will review your trip and reply with a quote.</p>
        <Button variant="outline-dark" className="mt-6" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="quote-website">Leave this field empty</label>
        <input id="quote-website" type="text" tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-name" label="Name" required error={errors.name?.message}>
          {(props) => <input {...props} type="text" autoComplete="name" className={inputClass} {...register("name")} />}
        </FormField>
        <FormField id="quote-email" label="Email" required error={errors.email?.message}>
          {(props) => <input {...props} type="email" autoComplete="email" className={inputClass} {...register("email")} />}
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-phone" label="Phone" required error={errors.phone?.message}>
          {(props) => <input {...props} type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />}
        </FormField>
        <FormField id="quote-service" label="Service" required error={errors.service?.message}>
          {(props) => (
            <select {...props} className={inputClass} {...register("service")}>
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-pickup" label="Pickup" required error={errors.pickup?.message}>
          {(props) => <input {...props} type="text" placeholder="Address or airport" className={inputClass} {...register("pickup")} />}
        </FormField>
        <FormField id="quote-dropoff" label="Drop-off" required error={errors.dropoff?.message}>
          {(props) => <input {...props} type="text" placeholder="Address or airport" className={inputClass} {...register("dropoff")} />}
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FormField id="quote-date" label="Date" required error={errors.date?.message}>
          {(props) => <input {...props} type="date" className={inputClass} {...register("date")} />}
        </FormField>
        <FormField id="quote-time" label="Time" required error={errors.time?.message}>
          {(props) => <input {...props} type="time" className={inputClass} {...register("time")} />}
        </FormField>
        <FormField id="quote-passengers" label="Passengers" required error={errors.passengers?.message}>
          {(props) => <input {...props} type="text" inputMode="numeric" placeholder="2" className={inputClass} {...register("passengers")} />}
        </FormField>
        <FormField id="quote-vehicle" label="Vehicle" required error={errors.vehicle?.message}>
          {(props) => (
            <select {...props} className={inputClass} {...register("vehicle")}>
              <option value="">Choose a vehicle</option>
              {fleet.map((v) => (
                <option key={v.slug} value={v.name}>
                  {v.name} (up to {v.passengers})
                </option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
          )}
        </FormField>
      </div>
      <FormField id="quote-notes" label="Notes" error={errors.notes?.message} hint="Flight number, luggage, child seats or anything else we should know.">
        {(props) => <textarea {...props} rows={4} className={textareaClass} {...register("notes")} />}
      </FormField>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
          {errorText}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden="true" />
            Request a quote
          </>
        )}
      </Button>
    </form>
  );
}
