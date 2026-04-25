import { Outlet } from "react-router-dom";

import Header from "../Common/Header";

import Footer from "../Common/Footer";
const TemplateOne = () => {
  return (
    <div>
      <div className="container">
        <div className="row">
          <Header />

          <Outlet />

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default TemplateOne;
