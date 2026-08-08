import type { ConsentDraft } from '../domain/consent'

export async function submitConsent(draft: ConsentDraft, signature: string) {
  await new Promise(resolve => setTimeout(resolve, 900))

  return {
    envelopeId: `ENV-${crypto.randomUUID().slice(0, 10).toUpperCase()}`,
    signedAt: new Date().toISOString(),
    signatureBytes: signature.length,
    signer: draft.fullName,
  }
}
