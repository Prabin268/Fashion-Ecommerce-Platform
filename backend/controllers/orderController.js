import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";

// Place COD Order
const placeOrder = async (req, res) => {
  try {
    const userId = req.body.userId;

    if (!userId) {
      return res.json({
        success: false,
        message: "User not found. Please login again.",
      });
    }

    const { items, amount, address, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Create complete order items with product details
    const orderItems = [];

    for (const item of items) {
      const product = await productModel.findById(item.productId);

      if (!product) continue;

      orderItems.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        category: product.category,
        subCategory: product.subCategory,
        size: item.size,
        quantity: item.quantity,
      });
    }

    const orderData = {
      userId,
      items: orderItems,
      amount,
      address,
      paymentMethod: paymentMethod || "COD",
      payment: false,
      date: Date.now(),
    };

    const order = await orderModel.create(orderData);

    // Clear cart after successful order
    await userModel.findByIdAndUpdate(userId, {
      cartData: {},
    });

    res.json({
      success: true,
      message: "Order Placed Successfully",
      order,
    });

  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Admin - Get all orders
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// User - Get own orders
const userOrders = async (req, res) => {
  try {
    const userId = req.body.userId;

    const orders = await orderModel.find({ userId });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// Admin - Update order status
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, {
      status,
    });

    res.json({
      success: true,
      message: "Status Updated",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export {
  placeOrder,
  allOrders,
  userOrders,
  updateStatus,
};