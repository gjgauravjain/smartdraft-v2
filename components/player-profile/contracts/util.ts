import * as yup from "yup";

export const getContractSchema = (isEditing: boolean) =>
  yup.object({
    team: isEditing
      ? yup.string().default("")
      : yup.string().required("Club is required"),
    startSeason: yup.string().default(""),
    endSeason: yup.string().default(""),
    contractType: yup.string().default(""),
    signingDate: yup.string().required("Signing date is required"),
    contractEndReason: yup.string().default(""),
  });

export type ContractSchema = yup.InferType<ReturnType<typeof getContractSchema>>;
