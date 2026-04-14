import { Component } from 'react'
import { Routes, Route } from 'react-router-dom'
import CanvasStagePage from './CanvasStagePage'
import HomePage from './HomePage'
import LibraryPage from './LibraryPage'

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unknown runtime error',
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7E88B] p-6">
          <div className="mx-auto max-w-3xl rounded-2xl border-4 border-black bg-white p-5">
            <h2 className="text-2xl font-black text-black">Canvas crashed</h2>
            <p className="mt-2 text-sm text-slate-700">
              Runtime error: {this.state.errorMessage}
            </p>
            <p className="mt-3 text-sm text-slate-700">
              Refresh the page after changes. If this persists, share this message.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

function App() {
  return (
    <div className="h-full">
      <CanvasErrorBoundary>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/canvas" element={<CanvasStagePage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </CanvasErrorBoundary>
    </div>
  )
}

export default App
