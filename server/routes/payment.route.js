import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
  createOrder,
  verifyPayment,
} from "../controllers/payment.controller.js";

const paymentRouter = express.Router();

paymentRouter.get("/order", isAuth, createOrder);
paymentRouter.get("/verify", isAuth, verifyPayment);

export default paymentRouter;
