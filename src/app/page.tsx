"use client";
import { AppLayouts, HomeLayout } from "#components/layouts";
import { Stories } from "#components/elements";

const Home = () => {
  return (
    <>
      <AppLayouts>
        <HomeLayout>
          <Stories />
        </HomeLayout>
      </AppLayouts>
    </>
  );
};

export default Home;
