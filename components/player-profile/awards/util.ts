import * as yup from "yup";

export const accoladeSchema = yup.object({
  season: yup.string().required("Season is required"),
  accoladeCategory: yup.string().default(""),
  accoladeName: yup.string().required("Award is required"),
});

export type AccoladeSchema = yup.InferType<typeof accoladeSchema>;
