'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function PostPropertyPage() {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [price, setPrice] = useState('')
  const [bedrooms, setBedrooms] = useState('')
  const [bathrooms, setBathrooms] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const { error } = await supabase
      .from('properties')
      .insert([
        {
          title,
          description,
          location,
          price: Number(price),
          bedrooms: Number(bedrooms),
          bathrooms: Number(bathrooms),
          image_url: imageUrl,
        }
      ])

    if (error) {
      alert('Failed to post property')
      console.log(error)
    } else {
      alert('Property posted successfully')

      setTitle('')
      setDescription('')
      setLocation('')
      setPrice('')
      setBedrooms('')
      setBathrooms('')
      setImageUrl('')
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl"
      >

        <h1 className="text-4xl font-bold mb-8 text-green-700">
          Post Property
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Property title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="number"
            placeholder="Bedrooms"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="number"
            placeholder="Bathrooms"
            value={bathrooms}
            onChange={(e) => setBathrooms(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border p-4 rounded-xl"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-4 rounded-xl text-lg"
          >
            Post Property
          </button>

        </div>

      </form>

    </main>
  )
}