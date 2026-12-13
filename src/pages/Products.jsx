import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import GalleryCard from '../components/GalleryCard'

const Product = () => {
    const photos = [
  {
    id: 1,
    title: 'Croissant',
    image: '/images/croissant.jpg',
  },
  {
    id: 2,
    title: 'Chocolate Muffin',
    image: '/images/muffin.jpg',
  },
  {
    id: 3,
    title: 'Sourdough',
    image: '/images/sourdough.jpg',
  },
]
  return (
    <MainLayout>
        <PageTitle title="Product" />
         <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">
        {
            photos.map((p)=>(
                <GalleryCard key={p.id} title={p.title} image={p.image} />
            ))
        }
        <button className="mt-6 rounded-lg bg-red-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          Buy
        </button>
          <button className="mt-6 rounded-lg bg-red-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          Buy
        </button>
          <button className="mt-6 rounded-lg bg-red-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
          Buy
        </button>
        </div>
    </MainLayout>
  )
}

export default Product