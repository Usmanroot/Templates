import React, { useRef } from 'react'

export default function Swiper_Base() {
  const sliderRef = useRef(null)

  // Функция для прокрутки кнопками
  const scroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2
      
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' })
    }
  }

  // Фейковые данные для карточек (например, отзывы или соцсети)
  const items = [
    { id: 1, title: 'Twitch Goal', desc: 'Reach 5k followers this month' },
    { id: 2, title: 'Kick Subathon', desc: 'Planning a huge 24h stream soon' },
    { id: 3, title: 'YouTube PC', desc: 'New video about my $4k setup' },
    { id: 4, title: 'Discord Community', desc: 'Join for daily gaming nights' },
    { id: 5, title: 'Zalupa pro max', desc: 'The ultimate zalupa' },
  ]

  return (
    <div className='w-full max-w-[400px] h-[250px] p-4 flex flex-col gap-y-4 bg-slate-800 rounded-xl md:max-w-[1200px] md:h-[400px]'>
      <div className='flex justify-between items-center text-white'>
        <h3 className='font-bold text-xs md:font-bold md:text-lg'>Stream Highlights</h3>
        {/* Кнопки управления */}
        <div className='flex gap-x-2'>
          <button onClick={() => scroll('left')} className='px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded active:scale-95 transition-all'>&larr;</button>
          <button onClick={() => scroll('right')} className='px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded active:scale-95 transition-all'>&rarr;</button>
        </div>
      </div>

      {/* Сам контейнер свайпера */}
      <div 
        ref={sliderRef}
        className='flex gap-x-4 overflow-x-auto scroll-smooth snap-x snap-mandatory'
        style={{ scrollbarWidth: 'none' }} // Скрываем скроллбар в Firefox
      >
        {items.map((item) => (
          <div 
            key={item.id} 
            className='min-w-[250px] md:min-w-[400px] md:max-w-[800px] md:min-h-[300px] bg-slate-900 text-white p-4 rounded-lg snap-start border border-slate-700 flex flex-col'
          >
            <h4 className='text-xs font-bold md:font-bold md:text-lg text-blue-400'>{item.title}</h4>
            <p className='text-xs md:text-sm text-slate-400 mt-2'>{item.desc}</p>
            <p className='text-[0.525rem] md:text-lg text-slate-500 mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, ex. Facilis commodi aliquam harum aperiam cum corrupti saepe molestiae nobis similique facere at ad deserunt autem natus asperiores obcaecati quam pariatur provident, dicta maiores laborum neque error? Iste, saepe quae!</p>
          </div>
        ))}
      </div>
    </div>
  )
}