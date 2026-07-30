// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../context/ShopContext';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { assets } from '../assets/assets';

// const Orders = () => {
//   const { token, backendUrl, currency } = useContext(ShopContext);
//   const [orders, setOrders] = useState([]);

//   const fetchUserOrders = async () => {
//     if (!token) return;
//     try {
//       const response = await axios.post(
//         `${backendUrl}/api/order/userorders`,
//         {},
//         { headers: { token } }
//       );

//       if (response.data.success) setOrders(response.data.orders);
//       else toast.error(response.data.message);
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   useEffect(() => {
//     fetchUserOrders();
//   }, [token]);

//   return (
//     <div>
//       <h3>My Orders </h3>
//       <div>
//         {orders.map((order, idx) => (
//           <div key={idx} className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700">
//             <img className="w-12" src={assets.parcel_icon} alt="Parcel Icon" />
//             <div>
//               {order.items.map((item, index) => (
//                 <p className="py-0.5" key={index}>
//                   {item.name} x {item.quantity} <span>{item.size}</span>
//                 </p>
//               ))}
//               <p className="mt-3 mb-2 font-medium">
//                 {order.address.firstName} {order.address.lastName}
//               </p>
//               <p>{order.address.street}, {order.address.city}, {order.address.state}, {order.address.country}, {order.address.zipcode}</p>
//               <p>{order.address.phone}</p>
//             </div>
//             <div>
//               <p>Items: {order.items.length}</p>
//               <p>Method: {order.paymentMethod}</p>
//               <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
//               <p>Date: {new Date(order.date).toLocaleDateString()}</p>
//             </div>
//             <p>{currency}{order.amount}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Orders = () => {
  const { token, backendUrl, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);

  const fetchUserOrders = async () => {
    if (!token) return;

    try {
      const response = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        {
          headers: { token },
        }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, [token]);

  return (
    <div className="border-t pt-16">
      <h2 className="text-2xl font-semibold mb-6">My Orders</h2>

      <div>
        {orders.map((order, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg p-5 mb-5"
          >
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b last:border-b-0 pb-4 mb-4"
              >
                {/* Product Image */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image?.[0] || item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded border"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/80?text=No+Image";
                    }}
                  />

                  <div>
                    <p className="font-semibold text-lg">{item.name}</p>

                    <div className="flex gap-4 mt-1 text-gray-600">
                      <p>
                        {currency}
                        {item.price}
                      </p>

                      <p>Qty: {item.quantity}</p>

                      {item.size && <p>Size: {item.size}</p>}
                    </div>
                  </div>
                </div>

                {/* Order Details */}
                <div className="text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Items:</span>{" "}
                    {order.items.length}
                  </p>

                  <p>
                    <span className="font-medium">Method:</span>{" "}
                    {order.paymentMethod}
                  </p>

                  <p>
                    <span className="font-medium">Payment:</span>{" "}
                    {order.payment ? "Done" : "Pending"}
                  </p>

                  <p>
                    <span className="font-medium">Date:</span>{" "}
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>

                {/* Total */}
                <div className="font-semibold text-lg">
                  {currency}
                  {order.amount}
                </div>
              </div>
            ))}

            {/* Shipping Address */}
            <div className="text-sm text-gray-600 mt-4">
              <p className="font-semibold">
                {order.address.firstName} {order.address.lastName}
              </p>

              <p>
                {order.address.street}, {order.address.city},{" "}
                {order.address.state}
              </p>

              <p>
                {order.address.country}, {order.address.zipcode}
              </p>

              <p>{order.address.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;