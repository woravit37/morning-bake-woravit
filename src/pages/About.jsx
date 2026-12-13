import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import GalleryCard from '../components/GalleryCard' 

function About() {
    const photos = [
  {
    id: 1,
    title: '',
    image: '/images/about.jpg',
  },
    ]
  return (
    <MainLayout>

      <PageTitle
        title="About Us"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        <section className="rounded-lg bg-white p-6 shadow-sm">
        {
            photos.map((p)=>(
                <GalleryCard key={p.id} title={p.title} image={p.image} />
            ))
            
        }
        </section>

        <section className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-red-700">
            Morning Bake
          </h3>

          <p className="mt-3 text-gray-600">
            location: Nakhon Pathom, Thailand
          </p>
          <p className="mt-3 text-gray-600">
            Open Hours:07:00-17:00
          </p>
          <p className="mt-3 text-gray-600">
            Tel:098xxxxxxx
          </p>
        </section>

      </div>

    </MainLayout>
  )
}

export default About