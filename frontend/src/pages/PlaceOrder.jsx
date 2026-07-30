import React, { useContext, useState } from 'react';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const PlaceOrder = () => {
  const { navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  });

  // Handle input changes
  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle order submission
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      // Prepare cart items array for backend
      const orderItems = [];
      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          const quantity = cartItems[productId][size];
          if (quantity > 0) {
            orderItems.push({
              productId,
              size,
              quantity
            });
          }
        }
      }

      if (orderItems.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      // Prepare order data for backend
      const orderData = {
        items: orderItems,
        address: formData,
        amount: getCartAmount() + delivery_fee,
        paymentMethod: 'COD'
      };

      // Send order to backend
      const response = await axios.post(
        `${backendUrl}/api/order/place`,
        orderData,
        { headers: { token } } // middleware will extract userId
      );

      if (response.data.success) {
        toast.success("Order placed successfully!");
        setCartItems({});
        navigate('/orders');
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t">
      {/* Left side: Delivery info */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1="DELIVERY" text2="INFORMATION" />
        </div>

        <div className="flex gap-3">
          <input required name="firstName" value={formData.firstName} onChange={onChangeHandler} className="input" placeholder="First name" />
          <input required name="lastName" value={formData.lastName} onChange={onChangeHandler} className="input" placeholder="Last name" />
        </div>

        <input required name="email" value={formData.email} onChange={onChangeHandler} className="input" placeholder="Email" />
        <input required name="street" value={formData.street} onChange={onChangeHandler} className="input" placeholder="Street" />

        <div className="flex gap-3">
          <input required name="city" value={formData.city} onChange={onChangeHandler} className="input" placeholder="City" />
          <input required name="state" value={formData.state} onChange={onChangeHandler} className="input" placeholder="State" />
        </div>

        <div className="flex gap-3">
          <input required name="zipcode" value={formData.zipcode} onChange={onChangeHandler} className="input" placeholder="Zipcode" />
          <input required name="country" value={formData.country} onChange={onChangeHandler} className="input" placeholder="Country" />
        </div>

        <input required name="phone" value={formData.phone} onChange={onChangeHandler} className="input" placeholder="Phone" />
      </div>

      {/* Right side: Cart total & Place Order */}
      <div className="mt-8 w-full sm:max-w-[400px]">
        <CartTotal />
        <div className="w-full text-end mt-8">
          <button type="submit" className="bg-black text-white px-16 py-3 text-sm">
            PLACE ORDER (COD)
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;