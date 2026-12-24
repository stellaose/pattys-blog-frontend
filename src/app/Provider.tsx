"use client";

import { Provider } from "react-redux";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "#/store";
import { Loader } from "#components/general";

// PersistGate is always rendered, so the page is mounted once. It shows the
// loader until the saved login state is restored, on the server and on the
// first client render alike, so hydration matches without an isClient switch
export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <GoogleOAuthProvider
      clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? ""}
    >
      <Provider store={store}>
        <PersistGate loading={<Loader />} persistor={persistor}>
          {children}
        </PersistGate>
      </Provider>
    </GoogleOAuthProvider>
  );
};
