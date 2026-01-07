import { Card } from '../components/Card/Card'
import { Footer } from '../components/Footer/Footer'
import { Header } from '../components/Header/Header'
import { Navigation } from '../components/Navigation/Navigation'
import { Wrapper } from '../components/Wrapper/Wrapper'
import type { Product } from '../types/productTypes'

interface MainPageInterface {
  products: Array<Product>
}

export function MainPage({ products }: MainPageInterface) {
  return (
    <>
      <Navigation />
      <Header />
      <Wrapper>
        {products.map((item) => (
          <Card>
            <img src={item.thumbnail} />
            <h5>{item.title}</h5>
            <p>{item.description}</p>
            <b>Price: {item.price}</b>
          </Card>
        ))}
      </Wrapper>
      <Footer />
    </>
  )
}
