import Link from "next/link"

interface LinkItem {
  href: string
  label: string
}

interface NavigationProps {
  activePath: string
  shopLinks: LinkItem[]
}

const linkBase = "text-sm uppercase tracking-[0.3em] transition-colors"

const Navigation = ({ activePath, shopLinks }: NavigationProps) => {
  const isShopActive = activePath.startsWith("/shop")
  const navItemClasses = (href: string) =>
    `${linkBase} ${activePath === href ? "text-noor-gold" : "text-noor-text/80 hover:text-noor-text"}`

  return (
    <nav className="flex items-center gap-10">
      <div className="group relative">
        <button
          className={`${linkBase} ${
            isShopActive ? "text-noor-gold" : "text-noor-text/80 hover:text-noor-text"
          } flex items-center gap-2`}
          aria-haspopup="true"
        >
          Shop
          <span className="h-2 w-2 rotate-45 border-b border-r border-current" />
        </button>
        <div className="pointer-events-none absolute left-1/2 top-10 z-40 hidden w-48 -translate-x-1/2 flex-col gap-1 rounded-lg border border-noor-cream bg-white p-3 shadow-lg group-hover:pointer-events-auto group-hover:flex group-focus-within:pointer-events-auto group-focus-within:flex">
          {shopLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm capitalize tracking-tight transition-colors ${
                activePath === item.href ? "bg-noor-cream text-noor-text" : "text-noor-text/80 hover:bg-noor-cream"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <Link href="/inspiration" className={navItemClasses("/inspiration")}>
        Inspiration
      </Link>
      <Link href="/about" className={navItemClasses("/about")}>
        About
      </Link>
    </nav>
  )
}

export default Navigation
