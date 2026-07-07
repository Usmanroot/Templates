import React from 'react'

// ИСПРАВЛЕНО: принимаем проп hasError
export default function Input({ hasError }) {
  
  // ИСПРАВЛЕНО: если проп передан — жестко ломаем компонент для теста
  if (hasError) {
    throw new Error("Искусственная ошибка для теста виджета!");
  }

  return (
    <div>
        <form action="">
            <input type="text" placeholder="Введите текст..." />
        </form>
    </div>
  )
}