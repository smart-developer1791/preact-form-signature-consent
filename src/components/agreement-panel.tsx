import { FileText, LockKeyhole } from 'lucide-preact'

export function AgreementPanel() {
  return (
    <section class="overflow-hidden rounded-md border border-[#d4d7cf] bg-white shadow-sm">
      <div class="flex items-center justify-between border-b border-[#e2e4de] px-5 py-4">
        <div class="flex items-center gap-3">
          <span class="flex h-9 w-9 items-center justify-center rounded-md bg-[#eceee7] text-[#5e6a57]">
            <FileText size={17} />
          </span>
          <div>
            <h2 class="text-sm font-semibold">Service agreement</h2>
            <p class="text-[10px] text-[#646c60]">VERSION 3.2 · JULY 2026</p>
          </div>
        </div>
        <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#61715b]">
          <LockKeyhole size={12} /> READ ONLY
        </span>
      </div>
      <div
        class="h-[420px] overflow-y-auto px-5 py-6 text-sm leading-7 text-[#555c52] sm:px-8"
        tabIndex={0}
        aria-label="Service agreement text"
      >
        <h3 class="text-lg font-semibold text-[#242a22]">
          Northwind Professional Services Agreement
        </h3>
        <p class="mt-4">
          This demonstration agreement describes the commercial relationship between Northwind
          Systems and the customer identified in the signature block. It is sample content and does
          not create a real legal obligation.
        </p>
        <Clause number="1" title="Services">
          Northwind will provide the implementation, advisory, and support services listed in an
          accepted statement of work. Each statement of work may define separate milestones, fees,
          and delivery assumptions.
        </Clause>
        <Clause number="2" title="Customer responsibilities">
          The customer will provide timely access to personnel, systems, and accurate information
          reasonably required to perform the services. Delays may affect delivery dates.
        </Clause>
        <Clause number="3" title="Confidential information">
          Each party will protect confidential information using reasonable safeguards and use it
          only to perform obligations under this agreement. Exclusions apply to public or
          independently developed information.
        </Clause>
        <Clause number="4" title="Data protection">
          Northwind will process personal data according to documented instructions, applicable
          privacy requirements, and the retention schedule selected by the customer.
        </Clause>
        <Clause number="5" title="Fees and payment">
          Undisputed invoices are due within thirty days. Taxes and approved expenses are billed
          separately unless a statement of work says otherwise.
        </Clause>
        <Clause number="6" title="Term and termination">
          Either party may terminate for material breach after a reasonable cure period. Accrued
          payment and confidentiality obligations survive termination.
        </Clause>
        <Clause number="7" title="Electronic execution">
          The parties agree that electronic signatures, copies, and records are enforceable to the
          extent allowed by applicable law.
        </Clause>
        <div class="mt-8 rounded-md border border-[#d9ddd4] bg-[#f6f7f3] p-4 text-xs leading-5">
          End of sample agreement · Document hash will be attached to the completion receipt.
        </div>
      </div>
    </section>
  )
}

function Clause({ number, title, children }: { number: string; title: string; children: string }) {
  return (
    <section class="mt-7">
      <h4 class="font-semibold text-[#2b3228]">
        {number}. {title}
      </h4>
      <p class="mt-2">{children}</p>
    </section>
  )
}
