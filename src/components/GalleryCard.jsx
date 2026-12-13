import React from 'react'

const GalleryCard = ({ title, image }) => {
    return (
    <article className="rounded-lg bg-white p-6
                        shadow-sm transition-shadow
                        hover:shadow-md">

      <div className="mb-4 text-4xl">
        <img src={image} alt="" />
      </div>

      <h3 className="text-xl font-bold text-teal-700">
        {title}
      </h3>

    </article>
  )
}

export default GalleryCard