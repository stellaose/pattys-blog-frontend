/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useGetDataQuery} from "#/store";
import { useNotify } from "#components/general";
import { endpoints } from "#model/endpoints";

export const useGetLoggedInUser = (isLoggedIn: boolean) => {

  const { Notify } = useNotify();

  const { data, isLoading, refetch, error, isError } = useGetDataQuery(
    {
      getUrl: endpoints.user.profile,
    },
    {
      skip: !isLoggedIn,
    },
  );

  useEffect(() => {
    if (!isLoggedIn) return;

    if (isError) {
      const errorMessage =
        (error as any)?.data?.message ||
        (error as any)?.message ||
        "Something went wrong while fetching admin details.";

      if ("data" in error) {
        Notify(errorMessage, false);
      }
      return;
    }
  }, [data, error, isError, isLoggedIn]);

  return { refetch, isLoading, data: data?.user };
};

export const useGetUserProfile = (userId: string | undefined) => {
  const { Notify } = useNotify();

  const { data, isLoading, refetch, error, isError } = useGetDataQuery(
    {
      getUrl: endpoints.user.publicProfile.replace(":userId", userId ?? ""),
    },
    {
      skip: !userId,
    },
  );

  useEffect(() => {
    if (!userId) return;

    if (isError) {
      const errorMessage =
        (error as any)?.data?.message ||
        (error as any)?.message ||
        "Something went wrong while fetching this profile.";

      if ("data" in error) {
        Notify(errorMessage, false);
      }
    }
  }, [error, isError, userId]);

  return {
    refetch,
    isLoading,
    isError,
    user: data?.user,
    blogs: data?.blogs ?? [],
  };
};
