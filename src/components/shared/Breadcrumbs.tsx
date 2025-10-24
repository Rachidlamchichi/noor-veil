import Link from "next/link"

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
}

const Breadcrumbs = ({ items }: BreadcrumbsProps) => {
  return (
    <nav aria-label="breadcrumb" className="text-xs uppercase tracking-[0.3em] text-noor-text/60">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href && index !== items.length - 1 ? (
              <Link href={item.href} className="hover:text-noor-gold">
                {item.label}
              </Link>
            ) : (
              <span className="text-noor-text">{item.label}</span>
            )}
            {index !== items.length - 1 && <span className="opacity-40">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
