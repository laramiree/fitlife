type Props = { loading: boolean; error: boolean; retry: () => void; message: string }
export default function CatalogStatus({ loading, error, retry, message }: Props) {
  return (
    <div role="status" className="p-10 text-center text-secondary">
      {loading ? (
        'Loading…'
      ) : error ? (
        <>
          Unable to load the catalog.
          <button className="font-bold text-primary underline" onClick={retry}>
            Try again
          </button>
        </>
      ) : (
        message
      )}
    </div>
  )
}
