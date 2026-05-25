import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default async function Home() {

  const { data: properties } = await supabase
    .from('properties')
    .select('*')

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">

        <h1 className="text-3xl font-bold text-green-700">
          NyumbaHub
        </h1>

        <div className="flex gap-4">

          <Link href="/login">

            <button className="border border-green-700 text-green-700 px-5 py-2 rounded-xl">

              Login

            </button>

          </Link>

          <Link href="/post-property">

            <button className="bg-green-700 text-white px-5 py-2 rounded-xl hover:bg-green-800 transition">

              Post Property

            </button>

          </Link>

        </div>

      </nav>

      {/* Hero */}
      <section className="text-center py-20 px-6">

        <h2 className="text-5xl font-bold">
          Find Trusted Houses in Kenya
        </h2>

        <p className="mt-4 text-gray-600">
          Browse verified listings from trusted landlords.
        </p>

      </section>

      {/* Listings */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 pb-20">

        {properties?.map((property) => (

          <Link
            href={`/properties/${property.id}`}
            key={property.id}
          >

            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:scale-105 transition cursor-pointer">

              <img
                src={property.image_url}
                alt={property.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">

                <h3 className="text-2xl font-bold">
                  {property.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {property.location}
                </p>

                <p className="mt-4 text-green-700 font-bold text-xl">
                  KSh {property.price.toLocaleString()}
                </p>

                <div className="flex gap-4 mt-4 text-gray-600">

                  <span>
                    {property.bedrooms} Bedrooms
                  </span>

                  <span>
                    {property.bathrooms} Bathrooms
                  </span>

                </div>

              </div>

            </div>

          </Link>

        ))}

      </section>

    </main>
  )
}