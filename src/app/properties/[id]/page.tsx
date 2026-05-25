import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params

  const { data: property } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()

  if (!property) {
    return <div>Property not found</div>
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-lg">

        <img
          src={property.image_url}
          alt={property.title}
          className="w-full h-[500px] object-cover"
        />

        <div className="p-8">

          <h1 className="text-4xl font-bold">
            {property.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {property.location}
          </p>

          <p className="text-3xl font-bold text-green-700 mt-6">
            KSh {property.price.toLocaleString()}
          </p>

          <div className="flex gap-6 mt-6 text-lg">
            <span>{property.bedrooms} Bedrooms</span>
            <span>{property.bathrooms} Bathrooms</span>
          </div>

          <p className="mt-8 text-gray-700 leading-8">
            {property.description}
          </p>

          <button className="mt-10 bg-green-700 text-white px-8 py-4 rounded-xl text-lg">
            Contact Landlord
          </button>

        </div>

      </div>

    </main>
  )
}