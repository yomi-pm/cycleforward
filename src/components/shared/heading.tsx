export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
      {children}
    </h2>
  )
}
