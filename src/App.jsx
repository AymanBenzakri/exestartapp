import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ClubProvider } from './context/ClubContext'
import { PublicLayout } from './components/SiteLayout'
import {
  AboutPage,
  AccountPage,
  BookingPage,
  CafePage,
  CartPage,
  ContactPage,
  HomePage,
  KidsActivityPage,
  KidsZonePage,
  LoginPage,
  MembershipsPage,
  NotFoundPage,
  ProductDetailPage,
  StorePage,
  TournamentsPage,
  ZoneDetailPage,
  ZonesPage,
} from './pages/PublicPages'
import {
  AdminGuard,
  AdminLayout,
  AdminLoginPage,
  AdminRoutePage,
} from './pages/AdminPages'
import './App.css'

const PAGE_LOADING_DURATION = 5000

function SiteLoadingScreen() {
  return (
    <div className="site-loading-screen" role="status" aria-live="polite" aria-label="Chargement du site NEXUS">
      <div className="site-loading-card">
        <p>En cours...</p>
        <div className="site-loading-wave" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <div className="site-loading-progress" aria-hidden="true"><span /></div>
      </div>
    </div>
  )
}

function AppRoutes() {
  const location = useLocation()
  const [finishedLocationKey, setFinishedLocationKey] = useState(null)
  const isLoading = finishedLocationKey !== location.key

  useEffect(() => {
    const timerId = window.setTimeout(() => setFinishedLocationKey(location.key), PAGE_LOADING_DURATION)
    return () => window.clearTimeout(timerId)
  }, [location.key])

  useEffect(() => {
    if (!isLoading) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isLoading])

  return (
    <>
      <div aria-hidden={isLoading} inert={isLoading}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="zones" element={<ZonesPage />} />
            <Route path="zones/:zoneId" element={<ZoneDetailPage />} />
            <Route path="booking" element={<BookingPage />} />
            <Route path="store" element={<StorePage />} />
            <Route path="store/:productId" element={<ProductDetailPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="cafe" element={<CafePage />} />
            <Route path="memberships" element={<MembershipsPage />} />
            <Route path="tournaments" element={<TournamentsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="kids-zone" element={<KidsZonePage />} />
            <Route path="kids-zone/:activityId" element={<KidsActivityPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route element={<AdminGuard />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminRoutePage resource="dashboard" />} />
              <Route path="reservations" element={<AdminRoutePage resource="reservations" />} />
              <Route path="zones" element={<AdminRoutePage resource="zones" />} />
              <Route path="customers" element={<AdminRoutePage resource="customers" />} />
              <Route path="memberships" element={<AdminRoutePage resource="memberships" />} />
              <Route path="tournaments" element={<AdminRoutePage resource="tournaments" />} />
              <Route path="products" element={<AdminRoutePage resource="products" />} />
              <Route path="orders" element={<AdminRoutePage resource="orders" />} />
              <Route path="messages" element={<AdminRoutePage resource="messages" />} />
              <Route path="analytics" element={<AdminRoutePage resource="analytics" />} />
              <Route path="settings" element={<AdminRoutePage resource="settings" />} />
            </Route>
          </Route>
        </Routes>
      </div>
      {isLoading && <SiteLoadingScreen />}
    </>
  )
}

export default function App() {
  return (
    <ClubProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ClubProvider>
  )
}
