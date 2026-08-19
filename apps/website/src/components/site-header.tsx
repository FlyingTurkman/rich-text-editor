import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { GitHubIcon } from "@/components/icons"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/site"

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-1">
          {siteConfig.nav.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              {item.title}
            </Link>
          ))}
          <Link
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-9 p-0")}
          >
            <GitHubIcon className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  )
}

export { SiteHeader }
