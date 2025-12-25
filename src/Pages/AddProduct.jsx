import { useState } from "react"

function AddProduct() {
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newProduct = {
      title,
      price
    }

    console.log("Produk baru:", newProduct)
    alert("Produk berhasil ditambahkan (simulasi)")
  }

  return (
    <div>
      <h1>Tambah Produk</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama Produk</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label>Harga</label>
          <br />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <button type="submit">Simpan</button>
      </form>
    </div>
  )
}

export default AddProduct
