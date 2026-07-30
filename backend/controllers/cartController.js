import userModel from '../models/userModel.js'

// Add products to user cart
const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body

    const userData = await userModel.findById(userId)
    if (!userData) return res.json({ success: false, message: "User not found" })

    // Initialize cartData if undefined
    let cartData = userData.cartData || {}

    if (cartData[itemId]) {
      cartData[itemId][size] = (cartData[itemId][size] || 0) + 1
    } else {
      cartData[itemId] = { [size]: 1 }
    }

    await userModel.findByIdAndUpdate(userId, { cartData })

    res.json({ success: true, message: "Added To Cart" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

// Update user cart
const updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body
    const userData = await userModel.findById(userId)
    if (!userData) return res.json({ success: false, message: "User not found" })

    let cartData = userData.cartData || {}

    if (quantity > 0) {
      if (!cartData[itemId]) cartData[itemId] = {}
      cartData[itemId][size] = quantity
    } else {
      // Remove the size entry when quantity drops to 0
      if (cartData[itemId]) {
        delete cartData[itemId][size]
        if (Object.keys(cartData[itemId]).length === 0) delete cartData[itemId]
      }
    }

    await userModel.findByIdAndUpdate(userId, { cartData })
    res.json({ success: true, message: "Cart Updated" })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

// Get user cart data
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body
    const userData = await userModel.findById(userId)
    if (!userData) return res.json({ success: false, message: "User not found" })

    let cartData = userData.cartData || {}
    res.json({ success: true, cartData })
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

export { addToCart, updateCart, getUserCart }
