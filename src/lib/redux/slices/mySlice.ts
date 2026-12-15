import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    count: 0
}

const mySlice = createSlice({
  name: 'my',
  initialState,
  reducers: {
    increaseCount: (state, action) => {
        state.count += 1
    },
    decreaseCount: (state, action) => {
        state.count -= 1
    },
  },
  extraReducers: () => {}
})

// `postAdded` creates actions with type "posts/postAdded"
export const { increaseCount, decreaseCount } = mySlice.actions
export default mySlice.reducer