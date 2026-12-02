"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { trackPublicEvent } from "@/lib/analytics";
import { submitInvitationAction } from "@/lib/actions/public-forms";
import { getTodayWibInputValue } from "@/lib/utils";
import {
  createInvitationSchema,
  type InvitationInput,
} from "@/lib/validations/invitation";

export function InvitationForm() {
  const t = useTranslations("invitation");
  const { toast } = useToast();
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const schema = React.useMemo(
    () =>
      createInvitationSchema({
        nameMin: t("validation.nameMin"),
        nameMax: t("validation.nameMax"),
        contactRequired: t("validation.contactRequired"),
        contactInvalid: t("validation.contactInvalid"),
        eventDateRequired: t("validation.eventDateRequired"),
        eventDatePast: t("validation.eventDatePast"),
        locationMin: t("validation.locationMin"),
        locationMax: t("validation.locationMax"),
      }),
    [t]
  );

  const form = useForm<InvitationInput>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      contact: "",
      eventDate: "",
      location: "",
      website: "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;
  const minDate = getTodayWibInputValue();

  async function onSubmit(values: InvitationInput) {
    setServerError(null);

    const result = await submitInvitationAction(values);
    if (!result.ok) {
      setServerError(result.error ?? t("errorGeneric"));
      return;
    }

    setIsSuccess(true);
    form.reset();
    trackPublicEvent("invitation_submit");
    toast({
      variant: "success",
      title: t("successTitle"),
      description: t("successMessage"),
    });
  }

  if (isSuccess) {
    return (
      <Card className="border-success/40">
        <CardHeader className="space-y-2">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-success/15 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <CardTitle>{t("successTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p role="status" aria-live="polite" className="text-foreground/90">
            {t("successMessage")}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setIsSuccess(false);
              setServerError(null);
            }}
          >
            {t("sendAnother")}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <p className="text-sm text-muted-foreground">{t("introNote")}</p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            {/* Honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="invitation-website">Website</label>
              <input
                id="invitation-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...form.register("website")}
              />
            </div>

            {serverError ? (
              <div
                role="alert"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            ) : null}

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("nameLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("namePlaceholder")}
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("contactLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      inputMode="tel"
                      placeholder={t("contactPlaceholder")}
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>{t("contactHelp")}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="eventDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("eventDateLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      min={minDate}
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("locationLabel")}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("locationPlaceholder")}
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t("submitting")}</span>
                </>
              ) : (
                t("submit")
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
