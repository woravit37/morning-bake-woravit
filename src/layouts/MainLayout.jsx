import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      <Navbar />

      <main className="mx-auto w-full max-w-6xl
                       flex-1 px-6 py-8">
        {children}
      </main>

      <Footer />

    </div>
  )
}

export default MainLayout