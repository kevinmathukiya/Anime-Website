"use client";

import Header from "@/app/pages/Header/Header";
import { Provider } from "react-redux";
import store, { persistor } from "@/app/store";
import { PersistGate } from 'redux-persist/integration/react';
import ThemeProvider from "@/app/ThemeProvider";

export function Providers({ children }) {
    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <ThemeProvider />
                {/*<Header />*/}
                {children}
            </PersistGate>
        </Provider>
    );
}