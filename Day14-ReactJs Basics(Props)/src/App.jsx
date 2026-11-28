import React from 'react'
import Card from './components/Card'

const App = () => {

  const user = "ramiz"
  const arr = ["Ramiz", "Srijan", "Sneha", "Dibyo", "Sumana"]
  const products = [
    {
      id: 1,
      badge: 'Best Seller',
      image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRMpeC9kgwQw7xPlsRgLhI-h5XqZjHQ4ETYYGN1cVfI_VLVhcNX',
      title: 'Nike Airforce Premium',
      subtitle: 'Own the Airforce',
      description: 'Step back into classic hoops style with a durable leather construction and crisp finish.',
      price: 111,
      ctaText: 'Buy Now',
    },
    {
      id: 2,
      badge: 'New Drop',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      title: 'Air Runner Crimson',
      subtitle: 'Built for Speed',
      description: 'Lightweight mesh upper paired with responsive cushioning for everyday training runs.',
      price: 135,
      ctaText: 'Buy Now',
    },
    {
      id: 3,
      badge: 'Limited',
      image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80',
      title: 'Retro Court Low',
      subtitle: 'Clean Street Heritage',
      description: 'Low-profile silhouette crafted with soft suede overlays and a grippy rubber outsole.',
      price: 124,
      ctaText: 'Buy Now',
    },
    {
      id: 4,
      badge: 'Trending',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
      title: 'CloudStride Pro',
      subtitle: 'All-Day Comfort',
      description: 'Breathable knit panels and a contoured midsole designed for effortless daily wear.',
      price: 149,
      ctaText: 'Buy Now',
    },
  ]

  return (
    <div className="flex flex-wrap min-h-screen w-full bg-zinc-950 p-6 selection:bg-white selection:text-zinc-950 text-white gap-3">

      {products.map(function (elem) {
        return <Card elem={elem} />
      })}

    </div>
  )
}

export default App