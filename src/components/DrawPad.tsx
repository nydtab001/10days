import { useEffect, useRef, useState, type PointerEvent } from 'react'

const COLORS = [
  { id: 'ink', value: '#1c1410', label: 'Brown' },
  { id: 'orange', value: '#f26923', label: 'Orange' },
  { id: 'gold', value: '#f9a31a', label: 'Gold' },
  { id: 'red', value: '#c2410c', label: 'Red' },
  { id: 'green', value: '#2f7d4a', label: 'Green' },
  { id: 'blue', value: '#2b5f9e', label: 'Blue' },
]

export function DrawPad({
  storageKey,
  prompt,
}: {
  storageKey: string
  prompt: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const lastPoint = useRef<{ x: number; y: number } | null>(null)
  const history = useRef<ImageData[]>([])
  const [color, setColor] = useState(COLORS[0].value)

  const paintBlank = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    ctx.fillStyle = '#fffdf9'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const saveDrawing = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      localStorage.setItem(storageKey, canvas.toDataURL('image/jpeg', 0.72))
    } catch {
      // Storage can fill up after several drawings; keep the current picture on screen.
    }
  }

  const snapshot = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
    if (history.current.length > 20) history.current.shift()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    const width = canvas.clientWidth
    const height = Math.round(width * 0.62)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    canvas.style.height = `${height}px`
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    paintBlank(ctx, canvas)

    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const image = new Image()
      image.onload = () => {
        ctx.drawImage(image, 0, 0, width, height)
      }
      image.src = saved
    }
    history.current = []
  }, [storageKey])

  const pointFromEvent = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  const startDraw = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    event.preventDefault()
    canvas.setPointerCapture(event.pointerId)
    snapshot()
    drawing.current = true
    lastPoint.current = pointFromEvent(event)
  }

  const moveDraw = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx || !lastPoint.current) return
    const next = pointFromEvent(event)
    ctx.strokeStyle = color
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(lastPoint.current.x, lastPoint.current.y)
    ctx.lineTo(next.x, next.y)
    ctx.stroke()
    lastPoint.current = next
  }

  const endDraw = () => {
    if (!drawing.current) return
    drawing.current = false
    lastPoint.current = null
    saveDrawing()
  }

  const undo = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const previous = history.current.pop()
    if (!canvas || !ctx || !previous) return
    ctx.putImageData(previous, 0, 0)
    saveDrawing()
  }

  const clear = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    snapshot()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    paintBlank(ctx, canvas)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    localStorage.removeItem(storageKey)
  }

  return (
    <div>
      <p className="kids-body leading-7 mb-3">{prompt}</p>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        {COLORS.map((swatch) => (
          <button
            key={swatch.id}
            type="button"
            aria-label={swatch.label}
            aria-pressed={color === swatch.value}
            onClick={() => setColor(swatch.value)}
            className={`h-11 w-11 rounded-full border-2 ${color === swatch.value ? 'border-[#1c1410]' : 'border-white'}`}
            style={{ backgroundColor: swatch.value }}
          />
        ))}
        <button
          type="button"
          onClick={undo}
          className="min-h-11 rounded-full border border-[#f26923]/40 px-4 text-sm font-semibold text-[#1c1410]"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={clear}
          className="min-h-11 rounded-full border border-[#f26923]/40 px-4 text-sm font-semibold text-[#1c1410]"
        >
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="draw-pad w-full rounded-sm border-2 border-dashed border-[#f26923]/40 bg-[#fffdf9]"
        onPointerDown={startDraw}
        onPointerMove={moveDraw}
        onPointerUp={endDraw}
        onPointerCancel={endDraw}
        aria-label={prompt}
      />
      <p className="mt-2 text-sm text-[#1c1410]/60 italic">Your drawing saves on this device.</p>
    </div>
  )
}
