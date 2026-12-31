import { AccountDrawer } from './components/AccountDrawer'
import { BagDrawer } from './components/BagDrawer'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MenuDrawer } from './components/MenuDrawer'
import { SearchOverlay } from './components/SearchOverlay'
import { SplashIntro } from './components/SplashIntro'
import { Toast } from './components/Toast'
import { StoreProvider, useStore } from './context/StoreContext'
import { CategoryPage } from './pages/CategoryPage'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'
import { WishlistPage } from './pages/WishlistPage'

function AppShell() {
  const { route } = useStore()

  return (
    <div className="min-h-svh flex flex-col bg-white text-[#111111]">
      <Header />

      <div className="flex-1">
        {route.view === 'home' && <HomePage />}
        {route.view === 'product' && <ProductPage slug={route.slug} />}
        {route.view === 'wishlist' && <WishlistPage />}
        {route.view === 'category' && <CategoryPage slug={route.slug} />}
      </div>

      <Footer />

      {/* Overlays & Drawers */}
      <MenuDrawer />
      <SearchOverlay />
      <BagDrawer />
      <AccountDrawer />
      <Toast />
      <SplashIntro />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  )
}
