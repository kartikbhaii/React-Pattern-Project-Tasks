
const ProductCard = ({post}) => {
  return (
    <div className="border rounded-lg p-4 text-white ">
      <img src={post.thumbnail} alt={post.title} className="w-full h-48 object-contain" />
      <h3>{post.title}</h3>
      <p>{post.brand}</p>
      <p>₹{post.price}</p>
      <p>{post.discountPercentage}% OFF</p>
      <p>⭐ {post.rating}</p>
      <p>{post.stock > 0 ? "In Stock" : "Out of Stock"}</p>
      <button 
      className="w-full bg-blue-500 text-white text-lg mt-2 rounded-lg cursor-pointer hover:bg-blue-600">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
