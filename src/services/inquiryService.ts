import { createClient } from '@supabase/supabase-js';
import type { InquiryPayload } from '@/types/inquiry';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Submit an enquiry to the backend.
 *
 * Phase 1: Persists the enquiry to the Supabase `inquiries` table for
 * record-keeping, and sends an email notification to the admin via
 * Web3Forms. The email fires first; the database insert runs in parallel.
 * If either succeeds, the user sees a success state. If both fail, the
 * user sees the error fallback.
 *
 * Phase 2 swap point: Replace the implementation below with a direct
 * call to a CRM endpoint, a Supabase Edge Function, or any other
 * backend. The function signature should remain unchanged.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<{ success: boolean }> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

  // Fire both operations in parallel — email notification + database persistence
  const [emailResult, dbResult] = await Promise.allSettled([
    // 1. Web3Forms — sends an email to the admin
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New enquiry from ${payload.name} — ${payload.enquiryType}`,
        from_name: '1 MEEL Website Enquiry',
        name: payload.name,
        email: payload.email,
        phone: payload.mobile,
        organisation: payload.organisation || 'Not provided',
        enquiry_type: payload.enquiryType,
        sku: payload.sku || 'Not applicable',
        message: payload.message,
        consent: payload.consent ? 'Yes — consent given' : 'No',
      }),
    }).then((res) => {
      if (!res.ok) throw new Error(`Web3Forms request failed (${res.status})`);
      return res.json();
    }),

    // 2. Supabase — persists to the inquiries table
    supabase.from('inquiries').insert({
      name: payload.name,
      email: payload.email,
      mobile: payload.mobile,
      organisation: payload.organisation || null,
      enquiry_type: payload.enquiryType,
      message: payload.message,
      consent: payload.consent,
      sku: payload.sku || null,
    }),
  ]);

  // If the email succeeded, consider it a success even if the DB insert failed
  if (emailResult.status === 'fulfilled' && emailResult.value?.success) {
    return { success: true };
  }

  // If the DB insert succeeded but email failed, still consider it a success
  if (dbResult.status === 'fulfilled' && !dbResult.value.error) {
    return { success: true };
  }

  console.error('Inquiry submission failed:', { emailResult, dbResult });
  return { success: false };
}
