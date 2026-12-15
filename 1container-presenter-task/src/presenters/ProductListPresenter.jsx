
import ProductCard from "./ProductCard"

const ProductListPresenter = ({product, loading, error, onAddToCart}) => {

    if(loading) return<p>Loading...</p>
    if(error) return<p>{error}</p>

  return (
    <>
    <div className="grid grid-cols-4 gap-4 bg-slate-700">
        {product.map((post) => (
            <ProductCard key={post.id} post={post} onAddToCart={onAddToCart} />
        ))}
    </div>
    </>
  )
}

export default ProductListPresenter