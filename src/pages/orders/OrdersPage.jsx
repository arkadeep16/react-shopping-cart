import axios from 'axios';
import OrdersGrid from './OrdersGrid';
import { useEffect, useState } from 'react';
import Header from '../../components/Header';
import './OrdersPage.css';


const OrdersPage = ({ cartItems }) => {
     const [orders, setOrders] = useState([])
     useEffect(() => {
          axios.get('/api/orders?expand=products')
               .then((res) => {
                    setOrders(res.data)
               })
     }, [])
     return (
          <>
               <title>Orders</title>

               <Header cartItems={cartItems} />
               <div className="orders-page">
                    <div className="page-title">Your Orders</div>

                    <OrdersGrid orders={orders} />
               </div>
          </>
     )
}

export default OrdersPage