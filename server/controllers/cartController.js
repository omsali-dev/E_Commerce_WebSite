import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
    try {
        const { userId, itemId, size } = req.body;

        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        await userModel.findByIdAndUpdate(userId, { cartData });

        return res
            .status(200)
            .json({ success: true, data: cartData, message: "Added to Cart" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, quantity } = req.body;

        const userData = await userModel.findById(userId);
        let cartData = await userData.cartData;

        cartData[itemId][size] = quantity;

        await userModel.findByIdAndUpdate(userId, { cartData });

        return res
            .status(200)
            .json({ success: true, data: cartData, message: "Cart Updated" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

const getUserCart = async (req, res) => {
    try {
        const { userId } = req.body;
        const userData = await userModel.findById(userId);
        const cartData = await userData.cartData;
        return res.status(200).json({ success: true, cartData });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

const deleteCart = async (req, res) => {
  try {
    const { userId, itemId } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (!user.cartData[itemId]) {
      return res.status(404).json({ success: false, message: "Product not found in cart" });
    }

    await userModel.updateOne(
      { _id: userId },
      { $unset: { [`cartData.${itemId}`]: "" } }
    );

    return res.status(200).json({ success: true, message: "Product removed from cart" });
  } catch (error) {
    console.error("Delete Cart Error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};


export { addToCart, updateCart, getUserCart, deleteCart };
