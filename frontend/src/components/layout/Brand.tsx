import { Link } from "react-router-dom"

export function Brand({ to = "/" }: { to?: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#7E1A27] via-[#63141E] to-[#450C14] p-1 shadow-md ring-1 ring-[#C5A059]/40 transition-all group-hover:scale-105 group-hover:ring-[#C5A059]/70 overflow-hidden">
        <img
          src="/images/emblem-ashoka-transparent.png"
          alt="State Emblem of India"
          className="size-7 object-contain drop-shadow-sm"
        />
      </span>
      <div className="flex items-center gap-1.5">
        <span className="font-legal-title text-base font-bold tracking-wide text-foreground transition-colors">
          JurisScan
        </span>
        <span className="rounded bg-[#C5A059]/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#C5A059] border border-[#C5A059]/30">
          INDIA
        </span>
      </div>
    </Link>
  )
}
