import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import medicineReducer from "./medicineSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    medicine: medicineReducer
  },
});

export default store;
