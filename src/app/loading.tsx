export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="space-y-4 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-noor-cream border-t-noor-gold"></div>
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Cargando...</p>
      </div>
    </div>
  )
}
