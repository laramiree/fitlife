interface SectionTitleProps {
  label: string
  title: string
  text: string
}
export default function SectionTitle({ label, title, text }: SectionTitleProps) {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-space-xl">
      <span className="text-label-lg text-primary font-bold uppercase tracking-wider mb-space-xs">
        {label}
      </span>
      <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface font-bold tracking-tight">
        {title}
      </h2>
      <p className="text-body-md text-on-surface-variant mt-space-xs">{text}</p>
    </div>
  )
}
