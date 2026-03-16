// import { configureStore } from "@reduxjs/toolkit";
// import hotelReducer from "./HotelSlice";
// import { userReducer } from "react";

// const store = configureStore({
//   reducer: {
//     hotel: hotelReducer,
//         user: userReducer,

//   },
// });
// export default store; 
import { configureStore } from "@reduxjs/toolkit";
// import hotelReducer from "./HotelSlice";
import hotelReducer from "./HotelSlice";

const store = configureStore({
  reducer: {
    hotel: hotelReducer,
    
  },
});

export default store;