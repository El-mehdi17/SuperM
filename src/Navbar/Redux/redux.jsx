import { configureStore ,createSlice} from "@reduxjs/toolkit";



const initialState = {
  cart: 0,
  items: []
  
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
    reducers: {
        addToCart(state, action) {
            state.cart += 1;
             state.items.push(action.payload);

   
     
        },
        removeFromCart(state) {
            if (state.cart > 0) {
                state.cart -= 1;
                state.items.pop();
            }
        },
        clearCart(state) {
            state.cart = 0;
            state.items = [];
            state.img = [];  

        },
    },
});


const loop=createSlice({
  name:"loop",
  initialState:{value:0},
  reducers:{
    increment:(state)=>{state.value+=1},
    decrement:(state)=>{state.value-=1}

  }
})
export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export const {increment,decrement}=loop.actions
const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    loop:loop.reducer,
  },
});
export default store;