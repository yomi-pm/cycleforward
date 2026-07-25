import Link from "next/link"

import { Container } from "./container"

import { Logo } from "@/components/shared/logo"

const navigation = [
  {
    title: "Take Action",
    href: "/take-action",
  },
  {
    title: "Learn",
    href: "/learn",
  },
  {
    title: "Stories",
    href: "/stories",
  },
  {
    title: "Businesses",
    href: "/businesses",
  },
  {
    title: "About",
    href: "/about",
  },
]

export function Footer() {
  return (
    <footer className="border-t bg-slate-50">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Logo />

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600">
              Helping people become sustainability champions through practical
              actions, education, and community.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 font-semibold">Explore</h3>

            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="text-sm text-slate-600 hover:text-primary"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-5 font-semibold">Stay Connected</h3>

            <p className="mb-4 text-sm text-slate-600">
              Get practical sustainability tips and inspiring stories delivered
              to your inbox.
            </p>

            <div className="flex gap-2">
              <input
                placeholder="Email address"
                className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-primary"
              />

              <button className="rounded-lg bg-primary px-5 text-white transition hover:opacity-90">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t py-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} CycleForward. All rights reserved.
        </div>
      </Container>
    </footer>
  )
}
