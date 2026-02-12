'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ProductProps {
  id: number
  title: string
  price: number
  image: string 
}

const ProductCard = ({ id, title, price, image }: ProductProps) => {
  return (
    <Link href={`/product/${id}`} className="block group">
      <div className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-lg transition-all duration-300">
        
        <div className="h-60 w-full mb-4 overflow-hidden rounded-md bg-gray-100">
          <img 
            src={image} 
            alt={title} 
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-gray-500">฿{price.toLocaleString()}</p>
      </div>
    </Link>
  )
}

export default function Home() {
  const [count, setCount] = useState(0)
  const fruits = ['Apple', 'Banana', 'Orange']
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setPosts(data.slice(0, 3)) 
      } catch (err) {
        setError('Error loading posts')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('savedName')
    if (saved) setSubmittedName(saved)
  }, [])

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setSubmittedName(name)
    localStorage.setItem('savedName', name)
    setName('')
  }

  const handleAlert = () => {
    alert('Button clicked!')
  }

  return (
    <main className="min-h-screen py-10 px-4 md:px-8 max-w-5xl mx-auto space-y-12 bg-gray-50 text-gray-900">
      <header className="text-center border-b pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">Onelife group holding</h1>
      </header>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">1. Counter</h2>
        <div className="flex items-center gap-4">
          <div className="text-lg">Count: <span className="font-mono font-bold text-2xl text-blue-600">{count}</span></div>
          <button onClick={() => setCount(prev => prev + 1)} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 active:scale-95 transition">Click me</button>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">2. List Rendering</h2>
        <ul className="list-disc list-inside space-y-1 text-gray-700">
          {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
        </ul>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">3. Alert Interaction</h2>
        <button onClick={handleAlert} className="border-2 border-red-500 text-red-500 px-5 py-2 rounded-lg hover:bg-red-50 transition font-medium">Trigger Alert</button>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">4. Custom Styling</h2>
        <div style={{ backgroundColor: 'skyblue', color: 'white', padding: '1.5rem', borderRadius: '0.5rem', fontWeight: 'bold' }}>Custom Style Component</div>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">5. API Fetching</h2>
        {loading && <p className="animate-pulse text-gray-400">Loading data...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && (
          <ul className="space-y-3">
            {posts.map(post => (
              <li key={post.id} className="bg-gray-50 p-3 rounded border border-gray-100"><h4 className="font-medium truncate">{post.title}</h4></li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4">6. Form</h2>
        <form onSubmit={handleFormSubmit} className="flex gap-3 mb-4">
          <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className="border border-gray-300 p-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-green-500" required />
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">Save</button>
        </form>
        {submittedName && <div className="p-4 bg-green-50 text-green-700 rounded-lg border border-green-200">Welcome, <strong>{submittedName}</strong></div>}
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-6">7. Product</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard 
            id={1} 
            title="MacBook Pro" 
            price={45900} 
            image="/image/macbookpro.png" 
          />
          <ProductCard 
            id={2} 
            title="iPhone 15" 
            price={32900} 
            image="/image/iphone15.png" 
          />
          <ProductCard 
            id={3} 
            title="iPad Air" 
            price={23900} 
            image="/image/ipadair.png" 
          />
        </div>
      </section>
    </main>
  )
}