import React, { useRef } from 'react'
import Car from '../components/Moshinka.jpg'

export default function Swiper_Cyber() {
  const swiperRef = useRef(null)

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollLeft += 280 // Скроллим ровно на ширину карточки + отступ
    }
  }

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollLeft -= 280
    }
  }

  const cards = [
    { id: 1, tag: 'LIVE', name: 'Cyberpunk 2077', img: Car },
    { id: 2, tag: 'VALORANT', name: 'Ranked Grind', img: Car },
    { id: 3, tag: 'HARDCORE', name: 'Minecraft 100 Days', img: Car },
    { id: 4, tag: 'SETUP', name: 'My Gaming Rig', img: Car },
  ]

  return (
    <div className='w-full max-w-[800px] bg-black p-6 rounded-2xl border border-purple-500/30 shadow-lg shadow-purple-500/10 flex flex-col gap-y-4 relative group'>
      
      {/* Стрелки управления, которые светятся при наведении на свайпер */}
      <button 
        onClick={handlePrev} 
        className='absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-purple-600/80 text-white font-bold rounded-full items-center justify-center hidden group-hover:flex hover:bg-purple-500 transition-all shadow-md shadow-purple-500/50'
      >
        &#8249;
      </button>
      <button 
        onClick={handleNext} 
        className='absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-purple-600/80 text-white font-bold rounded-full items-center justify-center hidden group-hover:flex hover:bg-purple-500 transition-all shadow-md shadow-purple-500/50'
      >
        &#8250;
      </button>

      <h2 className='text-xl font-black text-white uppercase tracking-widest border-l-4 border-purple-500 pl-2'>
        Recent Activity
      </h2>

      {/* Лента карточек */}
      <div 
        ref={swiperRef}
        className='flex gap-x-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2'
        style={{ scrollbarWidth: 'none' }}
      >
        {cards.map((card) => (
          <div 
            key={card.id}
            className='min-w-[260px] max-w-[260px] h-[320px] bg-zinc-900 rounded-xl overflow-hidden snap-start flex flex-col border border-zinc-800 transition-all duration-300 hover:border-purple-500 hover:shadow-md hover:shadow-purple-500/40 group/card'
          >
            {/* Обертка картинки с эффектом приближения при ховере */}
            <div className='w-full h-3/5 overflow-hidden relative'>
              <span className='absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wider z-10'>
                {card.tag}
              </span>
              <img 
                src={card.img} 
                alt={card.name} 
                className='w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110' 
              />
            </div>

            {/* Контент карточки */}
            <div className='p-4 flex flex-col justify-between grow'>
              <h3 className='text-white font-bold text-base tracking-tight line-clamp-2 group-hover/card:text-purple-400 transition-colors'>
                {card.name}
              </h3>
              <button className='w-full py-2 mt-2 bg-zinc-800 text-zinc-300 hover:bg-purple-600 hover:text-white font-bold text-xs rounded-lg transition-all active:scale-95'>
                Watch Clip
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}