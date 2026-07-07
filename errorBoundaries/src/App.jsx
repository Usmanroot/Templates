import React from 'react'
import Input from './input'
import ErrorBoundary_stream from './components/ErrorBoundary_stream'

export default function App() {
  return (
    <div>
      <ErrorBoundary_stream>
        <Input hasError/>
      </ErrorBoundary_stream>
    </div>
  )
}
