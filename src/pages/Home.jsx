import MainLayout from '../layouts/MainLayout'
import GalleryCard from '../components/GalleryCard'

function Home() {
    const photos = [
  {
    id: 1,
    title: 'Freshly baked',
    image: '/images/home.jpg',
  },
    ]
    return (
        <MainLayout>


      <section className="mt-8">
        <h2 className="text-2xl font-bold">
          Welcome to Green Horizon
        </h2>
        
        {
            photos.map((p)=>(
                <GalleryCard key={p.id} title={p.title} image={p.image} />
            ))
            
        }

        <button className="mt-6 rounded-lg bg-red-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          View Product
        </button>

      </section>

    </MainLayout>
    )
}

export default Home