import axios from 'axios';
import OrdersGrid from './OrdersGrid';
import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import './OrdersPage.css';


const OrdersPage = ({ cartItems, searchQuery, onSearchQueryChange }) => {
     const [orders, setOrders] = useState([])
     useEffect(() => {
          const fetchOrdersData = async () => {
               const res = await axios.get('/api/orders?expand=products')
               setOrders(res.data)
          }
          fetchOrdersData()

     }, [])

     return (
          <>
               <title>Orders</title>

               <Header cartItems={cartItems} searchQuery={searchQuery} onSearchQueryChange={onSearchQueryChange} />
               <div className="orders-page">
                    <div className="page-title">Your Orders</div>

                    <OrdersGrid orders={orders} />
               </div>
          </>
     )
}

export default OrdersPage