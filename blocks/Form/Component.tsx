"use client";
import type {
  FormFieldBlock,
  Form as FormType,
} from "@payloadcms/plugin-form-builder/types";

import { useRouter } from "next/navigation";
import React, { useCallback, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import RichText from "@/components/RichText";
import { Button } from "@/components/ui/button";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { toast as customToast } from "@/components/ui/toaster";

import { fields } from "./fields";
import { getClientSideURL } from "@/utilities/getURL";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type FormBlockType = {
  blockName?: string;
  blockType?: "formBlock";
  enableIntro: boolean;
  form: FormType;
  introContent?: SerializedEditorState;
};

export const FormBlock: React.FC<
  {
    id?: string;
  } & FormBlockType
> = (props) => {
  const {
    enableIntro,
    form: formFromProps,
    form: {
      id: formID,
      confirmationMessage,
      confirmationType,
      redirect,
      submitButtonLabel,
    } = {},
    introContent,
  } = props;

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
  });
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = formMethods;

  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>();
  const [error, setError] = useState<
    { message: string; status?: string } | undefined
  >();
  const [honey, setHoney] = useState("");
  const router = useRouter();
  const { executeRecaptcha } = useGoogleReCaptcha();

  // Helper function to show fake success (for bots)
  const showFakeSuccess = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setHasSubmitted(true);
      customToast({
        title: "Message Sent",
        description: "We have received your message, thank you!",
      });
      reset();
    }, 1500);
  }, [reset]);

  const onSubmit = useCallback(
    async (data: FormFieldBlock[]) => {
      // Honeypot check - if filled, it's a bot
      if (honey) {
        showFakeSuccess();
        return;
      }

      setIsLoading(true);
      setError(undefined);

      // reCAPTCHA verification
      if (executeRecaptcha) {
        try {
          const token = await executeRecaptcha("form_submit");

          const verifyResponse = await fetch("/api/verify-recaptcha", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token }),
          });

          const verifyResult = await verifyResponse.json();

          if (!verifyResult.success) {
            // Bot detected - show fake success to not reveal detection
            showFakeSuccess();
            return;
          }
        } catch (err) {
          console.error("reCAPTCHA error:", err);
          // Continue if reCAPTCHA fails - don't block legitimate users
        }
      }

      // Proceed with actual form submission
      const dataToSend = Object.entries(data).map(([name, value]) => ({
        field: name,
        value,
      }));

      try {
        const req = await fetch(
          `${getClientSideURL()}/api/form-submissions`,
          {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              "Content-Type": "application/json",
            },
            method: "POST",
          }
        );

        const res = await req.json();

        if (req.status >= 400) {
          setIsLoading(false);
          setError({
            message: res.errors?.[0]?.message || "Internal Server Error",
            status: res.status,
          });
          return;
        }

        setIsLoading(false);
        setHasSubmitted(true);
        customToast({
          title: "Message Sent",
          description: "We have received your message, thank you!",
        });
        reset();

        if (confirmationType === "redirect" && redirect) {
          const { url } = redirect;
          if (url) router.push(url);
        }
      } catch (err) {
        console.warn(err);
        setIsLoading(false);
        setError({
          message: "Something went wrong.",
        });
      }
    },
    [router, formID, redirect, confirmationType, reset, honey, executeRecaptcha, showFakeSuccess]
  );

  return (
    <div className="relative space-y-6 bg-stone-50 border-4 overflow-hidden border-stone-200 rounded-4xl p-6 sm:p-8 lg:p-12 shadow-xl shadow-stone-200/50">
      {/* <div className="absolute top-0 left-0 h-full w-full flex justify-center rounded-3xl items-center bg-white/50 backdrop-blur-xs ">
        <p className="text-neutral-800 text-lg text-center">
          Coming soon. <br /> Please contact us via email.
        </p>
      </div> */}

      {enableIntro && introContent && !hasSubmitted && (
        <RichText
          className="mb-8 lg:mb-12"
          data={introContent}
          enableGutter={false}
        />
      )}
      <div className="">
        <FormProvider {...formMethods}>
          {/* {!isLoading && hasSubmitted && confirmationType === "message" && (
            <RichText data={confirmationMessage} />
          )} */}
          {error && (
            <div>{`${error.status || "500"}: ${error.message || ""}`}</div>
          )}
          <h3 className="text-xl mb-4">Send us a message</h3>
          <form id={formID} onSubmit={handleSubmit(onSubmit)}>
            {/* Honeypot field - invisible to users, visible to bots */}
            <div
              style={{
                opacity: 0,
                position: "absolute",
                top: 0,
                left: 0,
                height: 0,
                width: 0,
                zIndex: -1,
              }}
            >
              <label htmlFor="website-honeypot">Website</label>
              <input
                id="website-honeypot"
                type="text"
                name="website-honeypot"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="mb-8 last:mb-0">
              {formFromProps &&
                formFromProps.fields &&
                formFromProps.fields?.map((field, index) => {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const Field: React.FC<any> =
                    fields?.[field.blockType as keyof typeof fields];
                  if (Field) {
                    return (
                      <div className="mb-6 last:mb-0" key={index}>
                        <Field
                          form={formFromProps}
                          {...field}
                          {...formMethods}
                          control={control}
                          errors={errors}
                          register={register}
                        />
                      </div>
                    );
                  }
                  return null;
                })}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className={cn(
                "w-full sm:w-auto",
                isLoading && "opacity-70 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                </span>
              ) : (
                (submitButtonLabel ?? "Send message")
              )}
            </Button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};
