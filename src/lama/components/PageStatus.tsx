interface StatusProps {
  status: string
  count: number
  label: string
}
export default function PageStatus({ status, count, label }: StatusProps) {
  if (status === 'Loading') return <p role="status">Loading {label}…</p>
  if (status === 'Error') return <p role="alert">Could not load {label}. Please try again later.</p>
  if (count === 0) return <p role="status">No {label} available.</p>
  return null
}
