import React, { useRef } from 'react'
import ProductImg from '../components/Moshinka.jpg'

export default function Swiper_Product() {
  const swiperRef = useRef(null)

  // Листаем ровно на одну карточку (ширина 300px + отступ gap-x-5, то есть 20px = 320px)
  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollLeft += 320
    }
  }

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollLeft -= 320
    }
  }

  // Данные товаров для магазина
  const products = [
    { id: 1, name: 'Premium Gaming Mouse', price: '$49.99', oldPrice: '$69.99', badge: 'Sale' },
    { id: 2, name: 'Mechanical Keyboard RGB', price: '$89.99', oldPrice: null, badge: 'New' },
    { id: 3, name: 'Wireless Gaming Headset', price: '$120.00', oldPrice: '$150.00', badge: 'Hot' },
    { id: 4, name: 'Custom Mousepad XXL', price: '$25.00', oldPrice: null, badge: null },
    { id: 5, name: 'HD Stream Web Camera', price: '$79.99', oldPrice: '$99.99', badge: 'Sale' },
    { id: 6, name: 'Gaming Laptop RTX 3080', price: '$1499.99', oldPrice: '$1799.99', badge: 'Sale' },
    { id: 7, name: 'Headset Gaming', price: '$79.99', oldPrice: '$99.99', badge: 'Hot' },
  ]

  return (
    <div className='w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-y-4 relative group'>
      
      {/* Шапка свайпера: заголовок и аккуратные стрелочки */}
      <div className='flex justify-between items-center mb-2'>
        <div>
          <h2 className='text-2xl font-bold text-gray-900'>Swiper Header</h2>
          <p className='text-sm text-gray-500'>Swiper Description</p>
        </div>
        
        {/* Стрелки управления (появляются четче при наведении на весь блок) */}
        <div className='flex gap-x-2'>
          <button 
            onClick={handlePrev} 
            className='w-9 h-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-bold transition-all active:scale-90 shadow-sm'
          >
            &#8249;
          </button>
          <button 
            onClick={handleNext} 
            className='w-9 h-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-bold transition-all active:scale-90 shadow-sm'
          >
            &#8250;
          </button>
        </div>
      </div>

      {/* Контейнер с товарами */}
      <div 
        ref={swiperRef}
        className='flex gap-x-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4'
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((product) => (
          <div 
            key={product.id}
            className='min-w-[300px] max-w-[300px] bg-white rounded-xl border border-gray-200 overflow-hidden snap-start flex flex-col transition-all duration-300 hover:shadow-md hover:border-blue-400'
          >
            {/* Область картинки с бэджем (Sale / New) */}
            <div className='w-full h-[180px] bg-gray-50 relative overflow-hidden'>
              {product.badge && (
                <span className={`absolute top-3 left-3 text-[10px] font-bold text-white px-2 py-1 rounded uppercase tracking-wider z-10 ${
                  product.badge === 'Sale' ? 'bg-red-500' : product.badge === 'New' ? 'bg-green-500' : 'bg-orange-500'
                }`}>
                  {product.badge}
                </span>
              )}
              <img 
                src={ProductImg} 
                alt={product.name} 
                className='w-full h-full object-cover transition-transform duration-300 hover:scale-105' 
              />
            </div>

            {/* Описание товара, цены и кнопка */}
            <div className='p-4 flex flex-col justify-between grow gap-y-3'>
              <div>
                <h3 className='font-semibold text-gray-800 text-base line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer'>
                  {product.name}
                </h3>
              </div>

              <div className='flex flex-col gap-y-3 mt-auto'>
                {/* Блок цен */}
                <div className='flex items-baseline gap-x-2'>
                  <span className='text-xl font-bold text-gray-900'>{product.price}</span>
                  {product.oldPrice && (
                    <span className='text-sm text-gray-400 line-through'>{product.oldPrice}</span>
                  )}
                </div>

                {/* Кнопка добавления в корзину */}
                <button className='w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg transition-all active:scale-95 shadow-sm shadow-blue-600/10'>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}