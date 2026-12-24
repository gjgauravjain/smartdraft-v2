"use client";

import { useCapabilities } from "@/lib/capabilities";
import { useStore } from "@/store/useStore";
import UploadCsvModal from "./UploadCsvModal";

const UploadCsvModalHost = () => {
  const { isSuperAdmin } = useCapabilities();
  const uploadCsvTransactionTypeModal = useStore(
    (state) => state.uploadCsvTransactionTypeModal,
  );

  if (!isSuperAdmin) return null;
  if (!uploadCsvTransactionTypeModal?.transactionType) return null;

  return (
    <UploadCsvModal uploadCsvTransactionType={uploadCsvTransactionTypeModal} />
  );
};

export default UploadCsvModalHost;
