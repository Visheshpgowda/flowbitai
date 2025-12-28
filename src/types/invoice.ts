export interface Invoice {
  vendor: string;
  invoiceNumber: string;
  rawText: string;
  fields: {
    serviceDate?: string | null;
    vatIncluded?: boolean | null;
    currency?: string | null;
  };
}
