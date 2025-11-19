import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PortfolioState {
  theme: "light" | "dark";
  activeSection: string;
}

const initialState: PortfolioState = {
  theme: "light",
  activeSection: "home",
};

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.theme = action.payload;
    },
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload;
    },
  },
});

export const { setTheme, setActiveSection } = portfolioSlice.actions;
export default portfolioSlice.reducer;

