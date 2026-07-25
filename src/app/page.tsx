import { getFeaturedActions } from "@/lib/actions"
const featuredActions = getFeaturedActions()
import { Hero } from "@/components/sections/hero"
import { CategoryBrowser } from "@/components/sections/category-browser"
import { ActionFinder } from "@/components/sections/action-finder"
import { ActionList } from "@/components/sections/action-list"
import { WhyCycleForward } from "@/components/sections/why-cycle-forward"
import { PlatformHighlights } from "@/components/sections/platform-highlights"
import { Newsletter } from "@/components/sections/newsletter"

export default function Home() {
  return (
    <>
      <Hero />

      <CategoryBrowser />

      <ActionList
        title="Start Here"
        description="New to sustainable living? Begin with these simple actions."
        actions={featuredActions}
        viewAllHref="/take-action"
      />

      <WhyCycleForward />

      <PlatformHighlights />

      <Newsletter />
    </>
  )
}
