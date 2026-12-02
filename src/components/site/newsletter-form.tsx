"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { trackPublicEvent } from "@/lib/analytics";
import { submitNewsletterAction } from "@/lib/actions/public-forms";
import {
  createNewsletterSchema,
  type NewsletterInput,
} from "@/lib/validations/newsletter";

export function NewsletterForm() {
  const t = useTranslations("footer");
  const { toast } = useToast();
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const schema = React.useMemo(
    () =>
      createNewsletterSchema({
        emailRequired: t("validation.emailRequired"),
        emailInvalid: t("validation.emailInvalid"),
        emailMax: t("validation.emailMax"),
      }),
    [t]
  );

  const form = useForm<NewsletterInput>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      company: "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: NewsletterInput) {
    setServerError(null);
    setSubmitted(false);

    const result = await submitNewsletterAction(values);
    if (!result.ok) {
      setServerError(result.error ?? t("newsletterError"));
      return;
    }

    setSubmitted(true);
    form.reset();
    trackPublicEvent("newsletter_subscribe");
    toast({
      variant: "success",
      title: t("newsletterSuccess"),
    });
  }

  return (
    <div className="space-y-3">
      <h3 className="font-serif text-lg font-semibold text-foreground">
        {t("newsletterTitle")}
      </h3>
      <p className="text-sm text-muted-foreground">{t("newsletterDescription")}</p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="space-y-3"
        >
          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="newsletter-company">Company</label>
            <input
              id="newsletter-company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...form.register("company")}
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex-1 space-y-1.5">
                  <FormLabel className="sr-only">
                    {t("newsletterEmailLabel")}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder={t("newsletterEmailPlaceholder")}
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t("newsletterSubmitting")}</span>
                </>
              ) : (
                t("newsletterSubmit")
              )}
            </Button>
          </div>

          {submitted ? (
            <p
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 text-sm font-medium text-success"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("newsletterSuccess")}</span>
            </p>
          ) : null}

          {serverError ? (
            <p
              role="alert"
              aria-live="polite"
              className="text-sm font-medium text-destructive"
            >
              {serverError}
            </p>
          ) : null}
        </form>
      </Form>
    </div>
  );
}
