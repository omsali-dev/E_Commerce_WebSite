import express from "express";
import {
    addToCart,
    updateCart,
    getUserCart,
    deleteCart,
} from "../controllers/cartController.js";
import authUser from "../middlewares/auth.js";

const cartRouter = express.Router();

// cartRouter.get("/get", authUser, getUserCart);
// cartRouter.post("/add", authUser, addToCart);
// cartRouter.put("/update", authUser, updateCart);

cartRouter.post("/get", authUser, getUserCart);
cartRouter.post("/add", authUser, addToCart);
cartRouter.post("/update", authUser, updateCart);
cartRouter.delete("/delete",authUser,deleteCart);

export default cartRouter;
