import { Container } from "@/components/layout/container"
import { Section } from "@/components/layout/section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  return (
    <Section className="bg-green-700 text-white">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Stay inspired.
          </h2>

          <p className="mt-4 text-lg text-green-100">
            Get one practical sustainability tip every week. No spam. Just
            simple ideas you can put into action.
          </p>

          <form className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-12 border-white/20 bg-white text-slate-900 placeholder:text-slate-500"
            />

            <Button
              size="lg"
              className="h-12 bg-white text-green-700 hover:bg-green-50"
            >
              Subscribe
            </Button>
          </form>

          <p className="mt-4 text-sm text-green-100">Unsubscribe anytime.</p>
        </div>
      </Container>
    </Section>
  )
}
