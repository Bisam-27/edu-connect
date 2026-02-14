import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./context/authSlice"; 

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store;
