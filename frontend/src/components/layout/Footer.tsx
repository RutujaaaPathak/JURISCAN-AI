import { Link } from "react-router-dom"

import { Brand } from "@/components/layout/Brand"

export function Footer() {
  return (
    <footer className="border-t border-[#C5A059]/25 bg-[#F5EFEB] dark:bg-[#110D10] text-[#1E1719] dark:text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Brand />
            <p className="mt-3 text-sm text-[#524648] dark:text-muted-foreground leading-relaxed">
              Automated Indian contract risk intelligence and clause extraction. Benchmarked against the Indian Contract Act, 1872, Arbitration Act, 1996, and DPDP Act, 2023.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-bold text-[#1A1416] dark:text-foreground font-legal-title">Platform</span>
              <Link to="/" className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]">
                Overview
              </Link>
              <Link
                to="/#features"
                className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]"
              >
                Practice Capabilities
              </Link>
              <Link
                to="/find-lawyer"
                className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]"
              >
                Advocate Directory
              </Link>
              <Link
                to="/dashboard"
                className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]"
              >
                Law Workspace
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold text-[#1A1416] dark:text-foreground font-legal-title">Statutory Compliance</span>
              <span className="text-xs text-[#524648] dark:text-muted-foreground flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-600 inline-block" />
                Indian Contract Act 1872
              </span>
              <span className="text-xs text-[#524648] dark:text-muted-foreground">Arbitration Act 1996</span>
              <span className="text-xs text-[#524648] dark:text-muted-foreground">DPDP Act 2023 Compliant</span>
              <span className="text-xs text-[#524648] dark:text-muted-foreground">100% Sovereign India Data</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-bold text-[#1A1416] dark:text-foreground font-legal-title">Governance</span>
              <Link
                to="/privacy"
                className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-[#524648] dark:text-muted-foreground transition-colors hover:text-[#7A1926]"
              >
                Terms of Practice
              </Link>
            </div>
          </nav>
        </div>
        <div className="flex flex-col gap-3 border-t border-[#C5A059]/20 pt-6 text-xs text-[#6E6164] dark:text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/emblem-ashoka-transparent.png"
              alt="State Emblem of India"
              className="size-4.5 object-contain"
            />
            <span>&copy; {new Date().getFullYear()} JurisScan-AI Technologies (India) Pvt. Ltd. All rights reserved.</span>
          </div>
          <span>Designed for legal assistance and contract diligence under Bar Council of India norms.</span>
        </div>
      </div>
    </footer>
  )
}
