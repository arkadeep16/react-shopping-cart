import axios from 'axios'
import Header from '../../components/Header'
import "./HomePage.css"
import '../../../starting-code/data/products'
import { useEffect, useState } from 'react'
import ProductsGrid from './productsGrid'


const HomePage = ({ cartItems }) => {
     const [products, setProducts] = useState([])


     useEffect(() => {
          const fetchHomeData = async () => {
               const res = await axios.get('/api/products')
               setProducts(res.data);
          }
          fetchHomeData()

     }, [])

     return (
          <>
               <title>Ecommerce Project</title>
               <Header cartItems={cartItems} />

               <div className="home-page">
                    <ProductsGrid products={products} />
               </div>
          </>
     )
}

export default HomePage