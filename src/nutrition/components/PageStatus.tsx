type Props = { status: string; retry: () => void }
export default function PageStatus({ status, retry }: Props) {
  return (
    <div role="status" className="grid min-h-[60vh] place-content-center text-center gap-4 p-6">
      <p className="text-headline-sm">{status}</p>
      {status !== 'Loading…' && (
        <button onClick={retry} className="rounded-full px-5 py-3 bg-primary text-white">
          Try again
        </button>
      )}
    </div>
  )
}
