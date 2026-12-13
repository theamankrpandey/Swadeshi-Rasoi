import { configureStore } from "@reduxjs/toolkit";
import MyCart from "./src/CartSlice";

const Store = configureStore({
    reducer:{   
        MyCart:MyCart
    }
})
export default Store;