import React from "react";
import { GoogleLogin } from ".";

export const PlatformLogin = () => {
  return (
    <>
      <div className="flex items-center justify-center w-full">
        <p className="text-[10.5px] text-grey-100 ">—</p>
        <p className="text-[10.5px] text-purple-200  font-semibold  ">
          or continue with
        </p>
        <p className="text-[10.5px] text-grey-100 ">—</p>
      </div>

      <div className="flex items-center mt-16 justify-center gap-x-4">
        <GoogleLogin />
      </div>
    </>
  );
};
