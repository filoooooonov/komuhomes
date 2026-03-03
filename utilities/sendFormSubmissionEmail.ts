import type { PayloadRequest } from "payload";
import { Resend } from "resend";

import type { Form, FormSubmission } from "@/payload-types";

type FormSubmissionAfterChange = (args: {
  doc: FormSubmission;
  operation: "create" | "update" | "delete";
  req: PayloadRequest;
}) => Promise<void> | void;

const resendApiKey = process.env.RESEND_API_KEY;
const resendFrom = process.env.RESEND_FROM_EMAIL;
const resendTo = process.env.RESEND_TO_EMAIL;

const resendClient = resendApiKey ? new Resend(resendApiKey) : null;

function formatSubmissionData(
  submissionData: FormSubmission["submissionData"]
) {
  if (!submissionData || submissionData.length === 0)
    return "No fields submitted.";

  return submissionData
    .map(({ field, value }) => `${field}: ${String(value ?? "")}`)
    .join("\n");
}

async function getFormTitle(
  form: FormSubmission["form"],
  fetchForm: () => Promise<Form | null>
) {
  if (typeof form === "object" && form && "title" in form) {
    return form.title as string;
  }

  const formDoc = await fetchForm();
  return formDoc?.title ?? "Form";
}

export const sendFormSubmissionEmail: FormSubmissionAfterChange = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== "create") return;
  if (!resendClient || !resendFrom || !resendTo) return;

  const formTitle = await getFormTitle(doc.form, async () => {
    try {
      const formId = typeof doc.form === "string" ? doc.form : doc.form?.id;
      if (!formId) return null;

      const result = await req.payload.findByID({
        id: formId,
        collection: "forms",
      });

      return result as Form;
    } catch (err) {
      req.payload.logger.warn(
        `Unable to fetch form title for submission ${doc.id}: ${err}`
      );
      return null;
    }
  });

  const textBody = formatSubmissionData(doc.submissionData);

  try {
    await resendClient.emails.send({
      from: resendFrom,
      to: resendTo,
      subject: `New ${formTitle} submission`,
      text: textBody,
    });
  } catch (err) {
    req.payload.logger.error(
      `Failed to send Resend email for submission ${doc.id}: ${err}`
    );
  }
};
