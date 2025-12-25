import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard"

function Home(){
    const [products, setProducts] = useState([])
    const [loading, setLoading ] = useState(true)

    useEffect(() => {
        fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(error => {
        console.error("Error:", error)
        setLoading(false)
      })
    }, [])

    if(loading){
        return <h2>Loading...</h2>
    }

    return (
    <div>
      <h1>Katalog Produk</h1>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
export default Home