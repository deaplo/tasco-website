import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import NewsPage from './pages/NewsPage'
import './styles.css'

const page = window.location.pathname.replace(/\/+$/, '')
const isNewsPage = page.endsWith('/news')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>{isNewsPage ? <NewsPage /> : <App />}</React.StrictMode>,
)

