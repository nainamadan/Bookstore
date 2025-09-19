// ab jaise agr user login nhi h toh usko carts or my profile ka option nhi dikhna chahiye
import {configureStore} from '@reduxjs/toolkit'
import authReducer from "./auth"
const store=configureStore({
  // reducer tell initial state login false and tells final state
  reducer:{
    // auth ki help se pta chlega konsa reducer use kr rhe h hm
    auth:authReducer,
  },
})

export default store;