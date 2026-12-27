"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createAssetAction } from "server/actions/assets";
import type {
  AssetFieldErrors,
  CreateAssetActionState,
} from "types/assets";

import { ASSET_TYPE_LABELS, OWNERSHIP_TYPE_LABELS } from "utils/assets";
import { useToast } from "hooks/useToast";
import Button from "components/Button";
import ButtonLink from "components/ButtonLink";
import CheckboxInput from "components/CheckboxInput";
import RadioGroup from "components/RadioGroup";
import SelectInput from "components/SelectInput";
import TextInput from "components/TextInput";

import styles from "./AssetForm.module.css";

type AssetFormProps = Readonly<{
  companyId: string;
}>;

type AssetFormValues = Readonly<{
  unit_number: string;
  asset_type: string;
  year: string;
  make: string;
  model: string;
  vin: string;
  license_plate: string;
  plate_state: string;
  is_over_10k_lbs: boolean;
  is_interstate: boolean;
  ownership_type: string;
}>;

const INITIAL_FORM_VALUES: AssetFormValues = {
  unit_number: "",
  asset_type: "",
  year: "",
  make: "",
  model: "",
  vin: "",
  license_plate: "",
  plate_state: "MI",
  is_over_10k_lbs: false,
  is_interstate: false,
  ownership_type: "OWNED",
};

const INITIAL_STATE: CreateAssetActionState = {
  status: "idle",
  message: "",
};

const AssetForm = ({ companyId }: AssetFormProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { showToast } = useToast();

  const [prevPathname, setPrevPathname] = useState(pathname);
  const [formValues, setFormValues] =
    useState<AssetFormValues>(INITIAL_FORM_VALUES);
  const [fieldErrors, setFieldErrors] = useState<AssetFieldErrors | undefined>(
  undefined,
);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (pathname.endsWith("/assets/new")) {
      setFormValues(INITIAL_FORM_VALUES);
      setFieldErrors(undefined);
    }
  }

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, type, value } = event.target;
    const nextValue =
      type === "checkbox" && "checked" in event.target
        ? event.target.checked
        : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (fieldErrors && name in fieldErrors) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleAction = async (
    prevState: CreateAssetActionState,
    formData: FormData,
  ): Promise<CreateAssetActionState> => {
    const result = await createAssetAction(companyId, prevState, formData);

    setFieldErrors(result.fieldErrors);

    if (result.status === "success" && result.assetId) {
      setFormValues(INITIAL_FORM_VALUES);
      setFieldErrors(undefined);
      showToast("success", result.message);
      router.push(`/assets/${result.assetId}`);
    } else if (result.status === "error" && result.message) {
      showToast("error", result.message);
    }

    return result;
  };

  const [, formAction, isPending] = useActionState(
    handleAction,
    INITIAL_STATE,
  );

  return (
    <form
      action={formAction}
      className={styles.form}
      autoComplete="off"
      noValidate
    >
      <section className={styles.section}>
        <h2>Vehicle &amp; Equipment Identity</h2>
        <div className={styles.grid}>
          <TextInput
            id="unit_number"
            name="unit_number"
            label="Unit Number"
            placeholder="e.g., Truck #109"
            value={formValues.unit_number}
            onChange={handleFieldChange}
            required
            maxLength={64}
            error={fieldErrors?.unit_number}
          />
          <SelectInput
            id="asset_type"
            name="asset_type"
            label="Asset Type"
            placeholder="Select asset type"
            options={ASSET_TYPE_LABELS}
            value={formValues.asset_type}
            onChange={handleFieldChange}
            required
            error={fieldErrors?.asset_type}
          />
          <TextInput
            id="year"
            name="year"
            label="Year"
            type="number"
            placeholder="e.g., 2024"
            value={formValues.year}
            onChange={handleFieldChange}
            min={1900}
            max={2100}
            error={fieldErrors?.year}
          />
          <TextInput
            id="make"
            name="make"
            label="Make"
            placeholder="e.g., Kenworth"
            value={formValues.make}
            onChange={handleFieldChange}
            maxLength={100}
          />
          <TextInput
            id="model"
            name="model"
            label="Model"
            placeholder="e.g., T880 Dump"
            value={formValues.model}
            onChange={handleFieldChange}
            maxLength={100}
          />
          <TextInput
            id="vin"
            name="vin"
            label="VIN / Serial Number"
            placeholder="17-char VIN or equipment serial"
            value={formValues.vin}
            onChange={handleFieldChange}
            maxLength={64}
          />
          <TextInput
            id="license_plate"
            name="license_plate"
            label="License Plate"
            placeholder="e.g., RB-4921"
            value={formValues.license_plate}
            onChange={handleFieldChange}
            maxLength={32}
          />
          <TextInput
            id="plate_state"
            name="plate_state"
            label="Plate State"
            placeholder="MI"
            value={formValues.plate_state}
            onChange={handleFieldChange}
            maxLength={2}
            error={fieldErrors?.plate_state}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Compliance &amp; Ownership</h2>
        <div className={styles.complianceGroup}>
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Operating Profile</legend>
            <div className={styles.checkboxGroup}>
              <CheckboxInput
                id="is_over_10k_lbs"
                name="is_over_10k_lbs"
                label="Over 10,000 lbs GVWR"
                description="Subject to commercial vehicle DOT inspection and safety rules."
                checked={formValues.is_over_10k_lbs}
                onChange={handleFieldChange}
              />
              <CheckboxInput
                id="is_interstate"
                name="is_interstate"
                label="Interstate Operations"
                description="Operates across state lines (requires IRP / IFTA / MC records)."
                checked={formValues.is_interstate}
                onChange={handleFieldChange}
              />
            </div>
          </fieldset>

          <RadioGroup
            name="ownership_type"
            legend="Ownership Type"
            options={OWNERSHIP_TYPE_LABELS}
            value={formValues.ownership_type}
            onChange={handleFieldChange}
            error={fieldErrors?.ownership_type}
          />
        </div>
      </section>

      <footer className={styles.footer}>
        <ButtonLink href="/assets" variant="secondary">
          Cancel
        </ButtonLink>
        <Button type="submit" variant="primary" disabled={isPending}>
          {isPending ? "Saving Asset..." : "Save Asset"}
        </Button>
      </footer>
    </form>
  );
};

export default AssetForm;
