import { CategoryRow } from '../components/CategoryRow'
import { EditorialStrip } from '../components/EditorialStrip'
import { HeroSlider } from '../components/HeroSlider'
import { TrendingGrid } from '../components/TrendingGrid'

export function HomePage() {
  return (
    <main>
      <HeroSlider />
      <CategoryRow />
      <EditorialStrip />
      <TrendingGrid />
    </main>
  )
}
