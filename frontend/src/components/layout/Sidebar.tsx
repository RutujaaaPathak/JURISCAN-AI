import { NavLink } from "react-router-dom"

import { useRole } from "@/context/RoleContext"
import { navigationForRole } from "@/lib/navigation"
import { ROLE_META } from "@/lib/roles"
import { cn } from "@/lib/utils"

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { role } = useRole()
  const sections = navigationForRole(role)

  return (
    <nav className="flex h-full flex-col gap-5 overflow-y-auto p-3" aria-label="Dashboard">
      {sections.map((section) => (
        <div key={section.label} className="flex flex-col gap-1">
          <p className="font-legal-title px-3 text-[10.5px] font-bold tracking-[0.14em] text-[#A68037] uppercase">
            {section.label}
          </p>
          {section.items.map((item) => {
            const Icon = item.icon

            if (item.comingSoon) {
              return (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title="Coming soon"
                  className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted-foreground/60"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                  <span className="ml-auto rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium">
                    Soon
                  </span>
                </span>
              )
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/40",
                    isActive
                      ? "border-brass/45 bg-gradient-to-br from-maroon to-maroon-deep font-semibold text-white shadow-[0_2px_8px_rgba(122,25,38,0.25)]"
                      : "border-transparent text-sidebar-foreground/75 hover:border-brass/25 hover:bg-sidebar-accent hover:text-primary",
                  )
                }
              >
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
              </NavLink>
            )
          })}
        </div>
      ))}

      <div className="mt-auto flex flex-col gap-1.5 rounded-xl border border-brass/30 bg-card px-3 py-2.5 shadow-xs">
        <p className="font-legal-title text-[10.5px] font-bold tracking-[0.14em] text-[#A68037] uppercase">
          Workspace
        </p>
        <p className="text-sm font-semibold text-primary">{ROLE_META[role].label}</p>
        <p className="text-xs text-muted-foreground">{ROLE_META[role].description}</p>
      </div>
    </nav>
  )
}
