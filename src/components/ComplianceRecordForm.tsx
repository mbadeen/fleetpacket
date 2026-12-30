"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  createAssetComplianceRecordAction,
  updateAssetComplianceRecordAction,
} from "server/actions/compliance";
import type { EditableComplianceRecord } from "server/db/compliance";
import type {
  ComplianceRecordFieldErrors,
  CreateComplianceRecordActionState,
  UpdateComplianceRecordActionState,
} from "types/compliance";
import { ASSET_RECORD_CATEGORY_LABELS } from "utils/compliance";
import { useToast } from "hooks/useToast";
import Button from "components/Button";
import ButtonLink from "components/ButtonLink";
import CheckboxInput from "components/CheckboxInput";
import FileInput from "components/FileInput";
import SelectInput from "components/SelectInput";
import TextAreaInput from "components/TextAreaInput";
import TextInput from "components/TextInput";

import formStyles from "components/Form.module.css";

type ComplianceRecordFormProps = Readonly<{
  companyId: string;
  assetId: string;
  record?: EditableComplianceRecord;
}>;

type RecordFormValues = Readonly<{
  record_category: string;
  title: string;
  reference_number: string;
  notes: string;
  does_not_expire: boolean;
  expiration_date: string;
}>;

const buildInitialValues = (
  record?: EditableComplianceRecord,
): RecordFormValues => ({
  record_category: record?.record_category ?? "",
  title: record?.title ?? "",
  reference_number: record?.reference_number ?? "",
  notes: record?.notes ?? "",
  does_not_expire: record?.does_not_expire ?? false,
  expiration_date: record?.expiration_date ?? "",
});

type FormActionState =
  | CreateComplianceRecordActionState
  | UpdateComplianceRecordActionState;

const INITIAL_STATE: FormActionState = {
  status: "idle",
  message: "",
};

const ComplianceRecordForm = ({
  companyId,
  assetId,
  record,
}: ComplianceRecordFormProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { showToast } = useToast();
  const isEditMode = Boolean(record);

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [formValues, setFormValues] = useState<RecordFormValues>(() =>
    buildInitialValues(record),
  );
  const [fieldErrors, setFieldErrors] = useState<
    ComplianceRecordFieldErrors | undefined
  >(undefined);
  const [fileInputKey, setFileInputKey] = useState(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (!isEditMode && pathname.endsWith("/records/new")) {
      setFormValues(buildInitialValues());
      setFieldErrors(undefined);
      setFileInputKey((prev) => prev + 1);
    }
  }

  const handleFieldChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, type, value } = event.target;
    const nextValue =
      type === "checkbox" && "checked" in event.target
        ? event.target.checked
        : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === "does_not_expire" && nextValue === true
        ? { expiration_date: "" }
        : {}),
    }));

    if (fieldErrors) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: undefined,
        ...(name === "does_not_expire" ? { expiration_date: undefined } : {}),
      }));
    }
  };

  const handleAction = async (
    prevState: FormActionState,
    formData: FormData,
  ): Promise<FormActionState> => {
    const result = record
      ? await updateAssetComplianceRecordAction(
          companyId,
          assetId,
          record.id,
          prevState,
          formData,
        )
      : await createAssetComplianceRecordAction(
          companyId,
          assetId,
          prevState,
          formData,
        );

    setFieldErrors(result.fieldErrors);

    if (result.status === "success") {
      if (!isEditMode) {
        setFormValues(buildInitialValues());
        setFileInputKey((prev) => prev + 1);
      }
      setFieldErrors(undefined);
      showToast("success", result.message);
      router.push(`/assets/${assetId}`);
    } else if (result.status === "error" && result.message) {
      showToast("error", result.message);
    }

    return result;
  };

  const [, formAction, isPending] = useActionState(
    handleAction,
    INITIAL_STATE,
  );

  const fileLabel = isEditMode
    ? "Replace Document File (PDF or Photo)"
    : "Document File (PDF or Photo)";

  const fileHint = record?.file_name
    ? `Current file: ${record.file_name}. Choose a new PDF, JPG, PNG, or WebP (up to 10 MB) to replace it.`
    : "Optional. Accepted formats: PDF, JPG, PNG, or WebP up to 10 MB.";

  const submitLabel = isEditMode
    ? isPending
      ? "Saving Changes..."
      : "Save Changes"
    : isPending
      ? "Saving Record..."
      : "Save Record";

  return (
    <form
      action={formAction}
      className={formStyles.form}
      autoComplete="off"
      noValidate
    >
      <section className={formStyles.section}>
        <h2>Document Details</h2>
        <div className={formStyles.grid}>
          <SelectInput
            id="record_category"
            name="record_category"
            label="Document Category"
            placeholder="Select category"
            options={ASSET_RECORD_CATEGORY_LABELS}
            value={formValues.record_category}
            onChange={handleFieldChange}
            required
            error={fieldErrors?.record_category}
          />
          <TextInput
            id="title"
            name="title"
            label="Document Title"
            placeholder="e.g., Annual DOT Safety Inspection"
            value={formValues.title}
            onChange={handleFieldChange}
            required
            maxLength={255}
            error={fieldErrors?.title}
          />
          <TextInput
            id="reference_number"
            name="reference_number"
            label="Reference / Policy / Permit Number"
            placeholder="e.g., DOT-2026-101"
            value={formValues.reference_number}
            onChange={handleFieldChange}
            maxLength={100}
            error={fieldErrors?.reference_number}
          />
          <div className={formStyles.fullWidth}>
            <TextAreaInput
              id="notes"
              name="notes"
              label="Notes"
              placeholder="Optional details (e.g., inspection shop, state/city coverage, renewal instructions)"
              value={formValues.notes}
              onChange={handleFieldChange}
              rows={4}
              maxLength={2000}
              error={fieldErrors?.notes}
            />
          </div>
          <div className={formStyles.fullWidth}>
            <FileInput
              key={fileInputKey}
              id="file"
              name="file"
              label={fileLabel}
              accept="application/pdf,image/jpeg,image/png,image/webp"
              hint={fileHint}
              onChange={handleFieldChange}
              error={fieldErrors?.file}
            />
          </div>
        </div>
      </section>

      <section className={formStyles.section}>
        <h2>Expiration &amp; Renewal</h2>
        <div className={formStyles.grid}>
          <TextInput
            id="expiration_date"
            name="expiration_date"
            label="Expiration Date"
            type="date"
            value={formValues.expiration_date}
            onChange={handleFieldChange}
            disabled={formValues.does_not_expire}
            required={!formValues.does_not_expire}
            error={fieldErrors?.expiration_date}
          />
          <div className={formStyles.checkboxOffset}>
            <CheckboxInput
              id="does_not_expire"
              name="does_not_expire"
              label="Document does not expire"
              description="Check for permanent records such as equipment titles or bills of sale."
              checked={formValues.does_not_expire}
              onChange={handleFieldChange}
            />
          </div>
        </div>
      </section>

      <footer className={formStyles.footer}>
        <ButtonLink href={`/assets/${assetId}`} variant="secondary">
          Cancel
        </ButtonLink>
        <Button type="submit" variant="primary" disabled={isPending}>
          {submitLabel}
        </Button>
      </footer>
    </form>
  );
};

export default ComplianceRecordForm;
