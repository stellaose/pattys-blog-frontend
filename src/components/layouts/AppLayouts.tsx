"use client";
import React from "react";
import { Footer, Header } from ".";
import { useAppSelector } from "#store/hook";
import { useAuth } from "#/hooks";
import { Loader } from "#components/general";

export const AppLayouts: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const state = useAppSelector((state) => state.app);

  const user = useAppSelector((state) => state.app.user);

  const { onLogout, postResponse } = useAuth();

  if (postResponse.isLoading) return <Loader />;

  return (
    <>
      <Header user={user} isLoggedIn={state.isLoggedIn} onLogout={onLogout} />
      <div className="min-h-screen">{children}</div>
      <Footer />
    </>
  );
};
