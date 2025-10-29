import AboutUs from "../(other)/about/about-us";
import HomeHeader from "./homeComponents/HomeHeader";
import Numbers from "./homeComponents/Numbers";
import InstituteOverview from "./homeComponents/InstituteOverview";
import UpdatesContainer from "./homeComponents/UpdatesContainer";


export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HomeHeader />
      <Numbers />
      <AboutUs />
      <InstituteOverview />
      <UpdatesContainer />
    </div>
  );
}
