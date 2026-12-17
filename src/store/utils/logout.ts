import { store } from "#/store";
import { authApi, globalApi } from "#/store/api";
import { setAllAppKeys } from "#/store/slice/app";


export const handleLogout = () => {
  if (!store.getState().app.isLoggedIn) return;

  store.dispatch(
    setAllAppKeys({
      request: undefined,
      response: undefined,
      url: "",
      isLoggedIn: false,
      isForgotPassword: false,
      userId: "",
      user: undefined,
    }),
  );

  store.dispatch(authApi.util.resetApiState());
  store.dispatch(globalApi.util.resetApiState());

  if (typeof window !== "undefined") {
    sessionStorage.clear();
  }
  window.location.replace("/auth/login");
};
