import * as yup from "yup";

export const eligibilitySchema = yup.object({
  eligibilityType: yup.string().required("Type is required"),
  season: yup.string().required("Season is required"),
  teamId: yup.string().default(""),
  eligibilityStatus: yup.string().default(""),
});

export type EligibilitySchema = yup.InferType<typeof eligibilitySchema>;
