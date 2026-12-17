import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RecordDetailPage from './pages/RecordDetailPage'
import RecordCreatePage from './pages/RecordCreatePage'
import RecordEditPage from './pages/RecordEditPage'
import NotFoundPage from './pages/NotFoundPage'
import Navigation from './components/Navigation'
import './App.css'


function App() {

  return (
    <>
      <Navigation />
      <main>
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/records/:id" element={<RecordDetailPage />} />
        <Route path="/records/new" element={<RecordCreatePage />} />
        <Route path="/records/:id/edit" element={<RecordEditPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </main>
    </>
  )
}

export default App