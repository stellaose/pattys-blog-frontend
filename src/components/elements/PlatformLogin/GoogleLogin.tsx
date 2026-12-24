"use client";
import React from "react";
import Image from "next/image";
import { useGoogleLogin } from "@react-oauth/google";
import { Google } from "#assets/svg";
import { useAuth } from "#/hooks";
import { useNotify } from "#/components/general";

const GoogleButton = ({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="flex items-center gap-x-4 w-full justify-center border rounded-lg border-white-150 h-12.25 cursor-pointer transition transform duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
  >
    <Image src={Google} alt="Google" width={20} height={20} />{" "}
    <span className="text-black-200 text-xs">Google</span>
  </button>
);

const ConfiguredGoogleLogin = () => {
  const { onGoogleLogin, postAuthResponse } = useAuth();
  const { Notify } = useNotify();

  // "auth-code" gives a one-time code the backend exchanges with Google,
  // so the browser never holds a Google token and the button keeps our design
  const login = useGoogleLogin({
    flow: "auth-code",
    onSuccess: ({ code }) => onGoogleLogin(code),
    onError: () => Notify("Google sign-in was cancelled or failed", false),
  });

  return (
    <GoogleButton
      onClick={() => login()}
      disabled={postAuthResponse.isLoading}
    />
  );
};

// Without a client ID Google's script throws, so the page would crash;
// the button stays and explains instead
const UnconfiguredGoogleLogin = () => {
  const { Notify } = useNotify();

  return (
    <GoogleButton
      onClick={() => Notify("Google sign-in is not available right now", false)}
    />
  );
};

export const GoogleLogin = () =>
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ? (
    <ConfiguredGoogleLogin />
  ) : (
    <UnconfiguredGoogleLogin />
  );
