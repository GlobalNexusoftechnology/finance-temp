import { Outlet } from "react-router-dom";
import { Navigation } from "../components/site/Navigation";
import { Footer } from "../components/site/Footer";

export default function MainLayout() {
  return (
    <>
      {" "}
      <Navigation /> <Outlet /> <Footer />{" "}
    </>
  );
}
