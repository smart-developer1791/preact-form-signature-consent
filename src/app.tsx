import { useCallback, useState } from 'preact/hooks'
import { del, get, set } from 'idb-keyval'
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  Download,
  FileSignature,
  Fingerprint,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-preact'
import { AgreementPanel } from './components/agreement-panel'
import { SignatureCanvas } from './components/signature-canvas'
import { consentSchema, consentSections, initialConsent, type ConsentDraft } from './domain/consent'
import { submitConsent } from './services/mock-consent-api'

const draftKey = 'signature-consent-draft'

export function App() {
  const [draft, setDraft] = useState<ConsentDraft>(initialConsent)
  const [signature, setSignature] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [receipt, setReceipt] = useState<{
    envelopeId: string
    signedAt: string
    signatureBytes: number
  } | null>(null)

  const update = (patch: Partial<ConsentDraft>) => {
    setDraft(current => {
      const next = { ...current, ...patch }
      void set(draftKey, next)
      return next
    })
  }

  const handleSignature = useCallback((value: string) => setSignature(value), [])

  const toggleAcknowledgement = (id: string) => {
    const exists = draft.acknowledgements.includes(id)
    update({
      acknowledgements: exists
        ? draft.acknowledgements.filter(item => item !== id)
        : [...draft.acknowledgements, id],
    })
  }

  const sign = async () => {
    const parsed = consentSchema.safeParse(draft)
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? 'Review the required fields.')
      return
    }
    if (!signature) {
      setMessage('Draw your signature before completing the agreement.')
      return
    }

    setBusy(true)
    setMessage('')
    const result = await submitConsent(draft, signature)
    setReceipt(result)
    await del(draftKey)
    setBusy(false)
  }

  const restore = async () => {
    const saved = await get<ConsentDraft>(draftKey)
    if (saved) {
      setDraft(saved)
      setMessage('Saved signer details restored. Signatures are never persisted.')
    } else {
      setMessage('No saved signer details found.')
    }
  }

  const reset = () => {
    setDraft(initialConsent)
    setSignature('')
    setReceipt(null)
    setMessage('')
    void del(draftKey)
  }

  const downloadReceipt = () => {
    if (!receipt) return
    const payload = {
      ...receipt,
      signer: draft.fullName,
      email: draft.email,
      agreementVersion: '3.2',
      acknowledgements: draft.acknowledgements,
    }
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = `${receipt.envelopeId.toLowerCase()}-receipt.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  if (receipt) {
    return (
      <main class="flex min-h-screen items-center justify-center bg-[#f0f1ed] p-4">
        <section class="w-full max-w-xl rounded-md border border-[#d1d6cb] bg-white p-8 text-center shadow-xl">
          <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e1f1e7] text-[#3d7251]">
            <CheckCircle2 size={32} />
          </span>
          <p class="mt-6 text-xs font-bold text-[#487858]">AGREEMENT COMPLETE</p>
          <h1 class="mt-2 text-3xl font-semibold">Signed and sealed</h1>
          <p class="mt-3 text-sm leading-6 text-[#6e776a]">
            Envelope <strong>{receipt.envelopeId}</strong> was signed on{' '}
            {new Date(receipt.signedAt).toLocaleString()}.
          </p>
          <div class="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <button
              class="inline-flex items-center justify-center gap-2 rounded-md bg-[#3f6749] px-5 py-3 text-sm font-semibold text-white"
              type="button"
              onClick={downloadReceipt}
            >
              <Download size={16} /> Download receipt
            </button>
            <button
              class="rounded-md border border-[#ccd2c7] px-5 py-3 text-sm font-semibold"
              type="button"
              onClick={reset}
            >
              New agreement
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main class="min-h-screen bg-[#f0f1ed]">
      <header class="border-b border-[#2d4434] bg-[#233a2b] text-white">
        <div class="mx-auto flex max-w-[1450px] items-center justify-between px-4 py-4 sm:px-6">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-md bg-[#b5cf93] text-[#253625]">
              <FileSignature size={20} />
            </span>
            <div>
              <p class="text-sm font-semibold">Accord Sign</p>
              <p class="text-[10px] text-white/70">ELECTRONIC CONSENT</p>
            </div>
          </div>
          <button
            class="rounded-md p-2 text-white/70 hover:bg-white/10"
            type="button"
            title="Restore signer details"
            onClick={() => void restore()}
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </header>

      <div class="mx-auto max-w-[1450px] p-3 sm:p-6">
        <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-xs font-bold text-[#57715a]">ENVELOPE · NW-2026-0719</p>
            <h1 class="mt-2 text-2xl font-semibold sm:text-3xl">Review and sign the agreement</h1>
          </div>
          <span class="inline-flex w-fit items-center gap-2 rounded-md border border-[#cdd5c8] bg-white px-3 py-2 text-xs font-semibold text-[#5f6b5b]">
            <Fingerprint size={15} /> Identity captured at signing
          </span>
        </div>

        <div class="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_430px]">
          <AgreementPanel />
          <section class="rounded-md border border-[#d4d7cf] bg-white shadow-sm xl:sticky xl:top-5">
            <div class="border-b border-[#e2e4de] p-5">
              <h2 class="text-base font-semibold">Signer details</h2>
              <p class="mt-1 text-xs leading-5 text-[#5d6659]">
                Complete each acknowledgement before signing.
              </p>
            </div>
            <div class="space-y-5 p-5">
              <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Field
                  label="Legal name"
                  value={draft.fullName}
                  placeholder="Alex Morgan"
                  onInput={fullName => update({ fullName })}
                />
                <Field
                  label="Work email"
                  type="email"
                  value={draft.email}
                  placeholder="alex@company.com"
                  onInput={email => update({ email })}
                />
                <Field
                  label="Role or title"
                  value={draft.role}
                  placeholder="Operations Director"
                  onInput={role => update({ role })}
                />
              </div>

              <div class="space-y-2">
                {consentSections.map(section => {
                  const active = draft.acknowledgements.includes(section.id)
                  return (
                    <button
                      class={`flex w-full items-start gap-3 rounded-md border p-3 text-left ${active ? 'border-[#8eae91] bg-[#f1f6ef]' : 'border-[#d8dcd4]'}`}
                      type="button"
                      role="checkbox"
                      aria-checked={active}
                      onClick={() => toggleAcknowledgement(section.id)}
                    >
                      <span
                        class={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${active ? 'border-[#4d7656] bg-[#4d7656] text-white' : 'border-[#abb4a7]'}`}
                      >
                        {active ? <Check size={13} /> : null}
                      </span>
                      <span>
                        <span class="block text-xs font-semibold">{section.title}</span>
                        <span class="mt-1 block text-[11px] leading-4 text-[#586254]">
                          {section.summary}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <SignatureCanvas onChange={handleSignature} />

              <button
                class={`flex w-full items-start gap-3 rounded-md border p-3 text-left ${draft.finalConsent ? 'border-[#8eae91] bg-[#f1f6ef]' : 'border-[#d8dcd4]'}`}
                type="button"
                role="checkbox"
                aria-checked={draft.finalConsent}
                onClick={() => update({ finalConsent: !draft.finalConsent })}
              >
                <span
                  class={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${draft.finalConsent ? 'border-[#4d7656] bg-[#4d7656] text-white' : 'border-[#abb4a7]'}`}
                >
                  {draft.finalConsent ? <Check size={13} /> : null}
                </span>
                <span class="text-xs font-semibold leading-5">
                  I intend to sign this agreement electronically and receive records at the email
                  above.
                </span>
              </button>

              {message ? (
                <div
                  role="status"
                  class="flex gap-2 rounded-md border border-[#e1bca4] bg-[#fff5ef] p-3 text-xs leading-5 text-[#8d5133]"
                >
                  <TriangleAlert class="mt-0.5 shrink-0" size={15} />
                  {message}
                </div>
              ) : null}

              <button
                class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#3f6749] px-5 py-3 text-sm font-semibold text-white"
                type="button"
                disabled={busy}
                onClick={() => void sign()}
              >
                {busy ? <Loader2 class="animate-spin" size={16} /> : <Send size={16} />} Sign
                agreement
              </button>

              <div class="flex items-center justify-between border-t border-[#e1e5dd] pt-4 text-[10px] text-[#5e685a]">
                <span class="inline-flex items-center gap-1.5">
                  <ShieldCheck size={13} /> Encrypted transport
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <BadgeCheck size={13} /> Audit receipt
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

function Field({
  label,
  value,
  placeholder,
  type = 'text',
  onInput,
}: {
  label: string
  value: string
  placeholder: string
  type?: string
  onInput: (value: string) => void
}) {
  return (
    <label class="block text-xs font-semibold">
      {label}
      <input
        class="mt-2 w-full rounded-md border border-[#ccd2c7] px-3 py-3 text-sm"
        type={type}
        value={value}
        placeholder={placeholder}
        onInput={event => onInput(event.currentTarget.value)}
      />
    </label>
  )
}
