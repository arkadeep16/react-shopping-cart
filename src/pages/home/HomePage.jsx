import axios from 'axios'
import Header from '../../components/Header'
import "./HomePage.css"
import '../../../starting-code/data/products'
import { useEffect, useState } from 'react'
import ProductsGrid from './productsGrid'


const HomePage = ({cartItems}) => {
     const [products, setProducts] = useState([])
     

     useEffect(() => {

          axios.get('/api/products')
               .then((res) => {
                    setProducts(res.data);
               });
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