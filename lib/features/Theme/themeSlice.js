import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    dark: false
}

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        setdarktrue: (state)=>{
            state.dark = true;
        },
        setdarkfalse: (state)=>{
            state.dark = false;
        }
    }
})

export const {setdarktrue,setdarkfalse} = themeSlice.actions
export default themeSlice.reducer;