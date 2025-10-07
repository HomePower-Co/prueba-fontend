import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface TemaEstado {
  darkMode: boolean;
}

const initialState: TemaEstado = {
  darkMode: false,
};

export const temaSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    cambioTema: (state) => {
      state.darkMode = !state.darkMode;
    },
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload;
    },
  },
});

export const { cambioTema, setTheme } = temaSlice.actions;

export default temaSlice.reducer;
