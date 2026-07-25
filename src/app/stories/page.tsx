import { PageHeader } from "@/components/shared/page-header"
import { Container } from "@/components/layout/container"
import { StoryCard } from "@/components/cards/story-card"
import { Newsletter } from "@/components/sections/newsletter"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const stories = [
  {
    title: "How a Lagos Community Reduced Plastic Waste",
    excerpt:
      "Residents worked together to organize weekly recycling drives and significantly reduced plastic waste in their neighborhood.",
    location: "Lagos",
    category: "Community",
    href: "#",
  },
  {
    title: "Turning Food Waste into Compost",
    excerpt:
      "A family transformed kitchen scraps into nutrient-rich compost for their home garden.",
    location: "Ibadan",
    category: "Home",
    href: "#",
  },
  {
    title: "Students Leading Campus Recycling",
    excerpt:
      "University students created collection points and inspired hundreds of their peers to recycle.",
    location: "Ile-Ife",
    category: "Education",
    href: "#",
  },
]

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        title="Stories"
        description="Real people creating real environmental impact through everyday actions."
      />

      <Container>
        <section className="py-16">
          <div className="rounded-2xl border bg-card p-10">
            <span className="text-sm font-medium text-primary">
              Featured Story
            </span>

            <h2 className="mt-4 text-4xl font-bold">
              One Neighborhood. Hundreds of Kilograms of Waste Diverted.
            </h2>

            <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">
              What started as a small weekend cleanup became a community-wide
              recycling initiative that inspired schools, businesses, and
              residents to rethink waste.
            </p>

            <Button className="mt-8" render={<Link href="#" />}>
              Read Story
            </Button>
          </div>
        </section>

        <section className="py-8">
          <h2 className="text-3xl font-bold">Community Stories</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <StoryCard key={story.title} {...story} />
            ))}
          </div>
        </section>

        <section className="py-20 text-center">
          <h2 className="text-3xl font-bold">Have a sustainability story?</h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We'd love to feature individuals, schools, businesses and
            communities making a positive environmental impact.
          </p>

          <Button className="mt-8" render={<Link href="/contact" />}>
            Share Your Story
          </Button>
        </section>
      </Container>

      <Newsletter />
    </>
  )
}
