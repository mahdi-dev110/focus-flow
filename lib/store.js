import { configureStore } from '@reduxjs/toolkit'
import themeSlice from "./features/Theme/themeSlice"
export const store = configureStore({
  reducer: {
    theme: themeSlice,
  }
})