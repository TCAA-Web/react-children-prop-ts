import { useEffect, useState } from 'react'
import { MainPage } from './pages/MainPage'

function App() {
  const [allProducts, setAllProducts] = useState([])

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => setAllProducts(data.products))
  }, [])

  return (
    <>
      <MainPage products={allProducts} />
    </>
  )
}

export default App
