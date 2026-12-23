import { CAPABILITIES_QUERY_KEY } from "@/app/api/react-query/capabilities";
import { CapabilitiesType } from "@/app/api/type/capabilities";
import { getQueryClient } from "@/app/provider";
import { UploadCsvTransactionType, useStore } from "@/store/useStore";

let pendingQueue: UploadCsvTransactionType[] = [];

export const promptSaveToCsv = (
  ...prompts: Array<UploadCsvTransactionType | null | undefined>
) => {
  const {
    currentOrganisation,
    uploadCsvTransactionTypeModal,
    setUploadCsvTransactionTypeModal,
  } = useStore.getState();

  const capabilities = getQueryClient().getQueryData<CapabilitiesType>([
    CAPABILITIES_QUERY_KEY,
    currentOrganisation,
  ]);

  if (!capabilities?.isSuperAdmin) return;

  const nextPrompts = prompts.filter(
    (prompt): prompt is UploadCsvTransactionType =>
      Boolean(prompt?.transactionType),
  );

  if (!nextPrompts.length) return;

  if (uploadCsvTransactionTypeModal) {
    pendingQueue.push(...nextPrompts);
    return;
  }

  const [first, ...rest] = nextPrompts;
  pendingQueue.push(...rest);
  setUploadCsvTransactionTypeModal(first);
};

export const closeUploadCsvPrompt = () => {
  const { setUploadCsvTransactionTypeModal } = useStore.getState();
  const next = pendingQueue.shift() ?? null;
  setUploadCsvTransactionTypeModal(next);
};
