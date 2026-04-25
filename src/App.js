import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Common/Header";
import Footer from "./Components/Common/Footer";
import Body from "./Components/Body";

import TemplateOne from "./Components/Layouts/TemplateOne";
import TemplateTwo from "./Components/Layouts/TemplateTwo";

import TodoApp from "./Components/Todo/index";

import TodoDetails from "./Components/Todo/TodoDetails";

import Home from "./Components/Pages/Home";
import About from "./Components/Pages/About";
import Services from "./Components/Pages/Services";
import Contact from "./Components/Pages/Contact";

import Login from "./Components/Pages/Login";

import UploadImage from "./Components/Pages/Upload";

import Dashboard from "./Components/Pages/Dashboard/Index";
import PageNotFound from "./Components/Pages/404";

import AuthGuard from "./Guard/Auth";

import {UserProvider} from "./ContextApi/UserContext";



const App = () => {
  return (
    <div>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<TemplateOne />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="contact" element={<Contact />} />
              <Route path="todos" element={<TodoApp />} />
              <Route path="todo/:id" element={<TodoDetails />} />
              <Route path="login" element={<Login />} />
              <Route path="upload" element={<UploadImage />} />
            </Route>
            
              <Route element={<AuthGuard />}>
                <Route path="/dashboard" element={<TemplateTwo />}>
                  <Route index element={<Dashboard />} />
                </Route>
              </Route>
            
            <Route path="/*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </div>
  );
};
export default App;
