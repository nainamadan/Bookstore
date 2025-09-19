// implemet reducer
import {createSlice} from '@reduxjs/toolkit'
const authSlice=createSlice({
// name of slice we can create multiple slices also and can give their refence in index.js
name:"auth",
initialState:{isloggedin:false,role:"user"},
reducers:{
  // used to change the current state
  login(state){
    state.isloggedin=true;
  },
  logout(state){
    state.isloggedin=false;
  },
  changeRole(state,action){
    // action sending from frontend or reducer us data ko role me rkh dega
    const role=action.payload;
    state.role=role;
  },
},


});
// imported in login page
export const authActions=authSlice.actions;
export default authSlice.reducer;