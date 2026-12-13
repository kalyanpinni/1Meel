export interface InquiryPayload {
  name: string;
  email: string;
  mobile: string;
  organisation?: string;
  enquiryType: string;
  message: string;
  consent: boolean;
  sku?: string;
}

export type InquiryState = 'idle' | 'submitting' | 'success' | 'error';
