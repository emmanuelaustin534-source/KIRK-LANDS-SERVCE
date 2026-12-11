"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { FormField, inputClass, textareaClass } from "@/components/forms/FormField";
import { contactSchema, submitToFormspree, type ContactValues } from "@/lib/forms";
import { siteConfig } from "@/data/site";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = async (values: ContactValues) => {
    if (values._gotcha) {
      // A bot filled the hidden field. Pretend it worked and send nothing.
      setStatus("success");
      return;
    }
    setStatus("loading");
    setErrorText("");
    const result = await submitToFormspree(siteConfig.formspreeId, { ...values, _subject: `Contact: ${values.subject}` });
    if (result.ok) {
      setStatus("success");
      toast("success", "Thank you. Your message has been sent.");
      reset();
      return;
    }
    const message =
      result.reason === "not-configured"
        ? `The form is not connected yet. Please call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`
        : `We could not send your message. Please try again, call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`;
    setErrorText(message);
    setStatus("error");
    toast("error", "Message not sent. See the note below the form.");
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-success/20 bg-success-bg p-8 text-center">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-navy-800">Message sent</h3>
        <p className="mt-2 text-ink-muted">Thank you. We will reply as soon as we can.</p>
        <Button variant="outline-dark" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      {/* Honeypot: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" required error={errors.name?.message}>
          {(props) => <input {...props} type="text" autoComplete="name" className={inputClass} {...register("name")} />}
        </FormField>
        <FormField id="contact-email" label="Email" required error={errors.email?.message}>
          {(props) => <input {...props} type="email" autoComplete="email" className={inputClass} {...register("email")} />}
        </FormField>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-phone" label="Phone number" required error={errors.phone?.message}>
          {(props) => <input {...props} type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />}
        </FormField>
        <FormField id="contact-subject" label="Subject" required error={errors.subject?.message}>
          {(props) => <input {...props} type="text" className={inputClass} {...register("subject")} />}
        </FormField>
      </div>
      <FormField id="contact-message" label="Message" required error={errors.message?.message}>
        {(props) => <textarea {...props} rows={5} className={textareaClass} {...register("message")} />}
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
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
