import { paths } from './navigation'
import { Link } from 'react-router-dom'

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to={paths.home}
      onClick={onClick}
      className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white"
    >
      <svg className="w-6 h-6 text-[#10b981] fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2L3 14h8l-2 8 11-13h-8l3-7z" />
      </svg>
      FitLife
    </Link>
  )
}
