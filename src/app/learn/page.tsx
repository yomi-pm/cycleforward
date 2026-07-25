import { PageHeader } from "@/components/shared/page-header"
import { Container } from "@/components/layout/container"
import { LearnCard } from "@/components/cards/learn-card"
import { Newsletter } from "@/components/sections/newsletter"

const featuredArticles = [
  {
    title: "The Beginner's Guide to Recycling in Nigeria",
    description: "Learn what can and cannot be recycled, and where to start.",
    category: "Recycling",
    readTime: "6 min read",
    href: "#",
  },
  {
    title: "Simple Ways to Reduce Plastic Waste Every Day",
    description: "Practical habits that make a real environmental difference.",
    category: "Plastic",
    readTime: "4 min read",
    href: "#",
  },
  {
    title: "Understanding the Circular Economy",
    description:
      "Discover how reusing and repairing resources benefits everyone.",
    category: "Sustainability",
    readTime: "8 min read",
    href: "#",
  },
]

const topics = [
  "Recycling",
  "Climate",
  "Waste Reduction",
  "Composting",
  "Energy",
  "Water",
]

export default function LearnPage() {
  return (
    <>
      <PageHeader
        title="Learn"
        description="Explore practical sustainability guides, environmental education, and simple ways to create positive change."
      />

      <Container>
        <section className="py-16">
          <h2 className="text-3xl font-bold">Featured Guides</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <LearnCard key={article.title} {...article} />
            ))}
          </div>
        </section>

        <section className="py-8">
          <h2 className="text-3xl font-bold">Browse Topics</h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {topics.map((topic) => (
              <div
                key={topic}
                className="rounded-full border px-5 py-2 text-sm font-medium"
              >
                {topic}
              </div>
            ))}
          </div>
        </section>

        <section className="py-16">
          <h2 className="text-3xl font-bold">Why Learn?</h2>

          <div className="mt-6 max-w-3xl space-y-4 leading-8 text-muted-foreground">
            <p>
              Small actions become powerful when they are backed by
              understanding. Our learning hub helps you make informed, practical
              decisions that benefit your community and the environment.
            </p>

            <p>
              Whether you're just beginning your sustainability journey or
              looking to deepen your knowledge, you'll find clear, actionable
              resources designed for everyday life.
            </p>
          </div>
        </section>
      </Container>

      <Newsletter />
    </>
  )
}
