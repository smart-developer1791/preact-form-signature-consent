import { z } from 'zod'

export interface ConsentDraft {
  fullName: string
  email: string
  role: string
  acknowledgements: string[]
  finalConsent: boolean
}

export const consentSections = [
  {
    id: 'authority',
    title: 'Authority to sign',
    summary: 'I confirm that I am authorized to accept this agreement for the named organization.',
  },
  {
    id: 'privacy',
    title: 'Data processing',
    summary: 'I have reviewed how account, usage, and support data is processed and retained.',
  },
  {
    id: 'electronic',
    title: 'Electronic records',
    summary: 'I agree that electronic signatures and records have the same effect as paper copies.',
  },
] as const

export const consentSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your legal name.'),
  email: z.email('Enter a valid work email.'),
  role: z.string().trim().min(2, 'Enter your role or title.'),
  acknowledgements: z
    .array(z.string())
    .length(consentSections.length, 'Review every acknowledgement.'),
  finalConsent: z.literal(true, { error: 'Confirm your intent to sign.' }),
})

export const initialConsent: ConsentDraft = {
  fullName: '',
  email: '',
  role: '',
  acknowledgements: [],
  finalConsent: false,
}
