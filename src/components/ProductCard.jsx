function ProductCard({product}){
    return(
        <div style={{
            border: "1px solid #ccc",
            margin: "10px",
            padding: "10px",
            width: "200px"
        }}>
            <img src={product.thumbnail} width="100%" alt="" />
            <h4>{product.title}</h4>
            <p>Harga : ${product.price}</p>

        </div>
    )
}

export default ProductCard