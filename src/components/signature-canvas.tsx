import { useEffect, useRef } from 'preact/hooks'
import SignaturePad from 'signature_pad'
import { Eraser, PenLine } from 'lucide-preact'

export function SignatureCanvas({ onChange }: { onChange: (signature: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const padRef = useRef<SignaturePad | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const pad = new SignaturePad(canvas, {
      minWidth: 0.8,
      maxWidth: 2.2,
      penColor: '#263b35',
      backgroundColor: 'rgb(255, 255, 255)',
    })
    padRef.current = pad

    const resize = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1)
      const previous = pad.isEmpty() ? null : pad.toData()
      canvas.width = canvas.offsetWidth * ratio
      canvas.height = canvas.offsetHeight * ratio
      canvas.getContext('2d')?.scale(ratio, ratio)
      pad.clear()
      if (previous) pad.fromData(previous)
    }

    const emit = () => onChange(pad.isEmpty() ? '' : pad.toDataURL('image/png'))
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    pad.addEventListener('endStroke', emit)

    return () => {
      observer.disconnect()
      pad.removeEventListener('endStroke', emit)
      pad.off()
      padRef.current = null
    }
  }, [onChange])

  const clear = () => {
    padRef.current?.clear()
    onChange('')
  }

  return (
    <div>
      <div class="mb-2 flex items-center justify-between">
        <span class="inline-flex items-center gap-2 text-xs font-semibold">
          <PenLine size={15} class="text-[#66775f]" /> Draw your signature
        </span>
        <button
          class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[#6e756b] hover:bg-[#eef0eb]"
          type="button"
          onClick={clear}
        >
          <Eraser size={14} /> Clear
        </button>
      </div>
      <div class="overflow-hidden rounded-md border border-[#cbd1c6] bg-white">
        <canvas
          ref={canvasRef}
          class="block h-40 w-full touch-none"
          aria-label="Signature drawing area"
        />
        <div class="border-t border-[#e2e5df] px-3 py-2 text-[10px] text-[#646c60]">
          SIGN ABOVE · ELECTRONIC SIGNATURE
        </div>
      </div>
    </div>
  )
}
