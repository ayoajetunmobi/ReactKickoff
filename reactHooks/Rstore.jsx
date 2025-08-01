import {configureStore } from "@reduxjs/toolkit";
import { slicers } from "./reduxStore";

export const store = configureStore({
    reducer: {
        counter:slicers.reducer,
    },
})