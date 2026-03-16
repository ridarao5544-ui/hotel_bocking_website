import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
  name: "User",
  initialState: {
    bookings: [],
  },
  reducers: {
    addUser: (state, action) => {
      state.bookings.push(action.payload);
    },
  },
});

export const { addUser } = UserSlice.actions;
export default UserSlice.reducer;