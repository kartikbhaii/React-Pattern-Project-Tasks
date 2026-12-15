
import { useState, useEffect } from "react"
import axios from "axios";
import ProductListPresenter from "../presenters/ProductListPresenter";

const ProductListContainer = () => {

    const [product, setProduct] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        axios
        .get("https://dummyjson.com/products")
        .then((res)=>setProduct(res.data.products))
        .catch((err)=>setError(err.message))
        .finally(()=>setLoading(false))
    },[])


  return (
    <>
    <ProductListPresenter 
    product={product}  
    loading={loading} 
    error={error} 
    />

    </>
    
  )
}

export default ProductListContainer;
