import Header from "../components/header/Header";
import { Outlet } from "react-router";
import Footer from "../components/common/Footer";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen justify-between">
      <Header />
      <div className="pt-20 max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
