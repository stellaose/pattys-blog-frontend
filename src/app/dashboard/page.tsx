"use client";
import { AppLayouts, FeedLayout } from "#components/layouts";
import { Feed } from "#components/elements";
import { useGetLoggedInUser } from "#/hooks";
import { Loader } from "#/components/general";

const Dashboard = () => {
  const { data, isLoading } = useGetLoggedInUser(true);

  // if (!isAllowed) return null;
  if (isLoading) return <Loader />;
  return (
    <>
      <AppLayouts>
        <FeedLayout user={data}>
          <Feed />
        </FeedLayout>
      </AppLayouts>
    </>
  );
};

export default Dashboard;
