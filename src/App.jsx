import React from "react";
//import React,{useContext, useState} from "react";
//import PropsTask from "./assets/PropsTask";
//import HomePage from "./assets/Components/HomePage";
//import LoginPage from "./assets/Components/LoginPage";
//import UseEffectEx from "./assets/UseEffectEx";
//import Validation from "./assets/Validation"
//import DisplayImg from "./assets/UseRefEx"
//import UseRefEx from "./assets/UseRefEx";
//import Context1 from "./assets/ContextComponents/Context1";
//import UseReducerEg from "./assets/Components/UseReducerEg";
//import ReactDOM from "./react-dom/client"
//import {Routes, Route, BrowserRouter, Link} from "react-router-dom";
//import Home from "./assets/Routing/Home"
//import About from "./assets/Routing/About"
//import Profile from "./assets/Routing/Profile"
//import Contact from "./assets/Routing/Contact"
//import Services from "./assets/Routing/Services"
//import AppDevelopment from "./assets/Routing/AppDevelpoment"
//import WebDevelopment from "./assets/Routing/WebDevelopment"
//import UiUxDesign from "./assets/Routing/UiUxDesign"
//import Navbar from "./assets/Routing/Navbar"
//import "./assets/Routing/Home.css"
//import MiniChatApp from "./assets/MiniChatApp"
//import UseParam from "./assets/UseParam";
//import { BrowserRouter, Routes, Route} from "react-router-dom";
//import UseParamEg from "./assets/UseParamEg";
//import Users from "./assets/Users";
//export const AppContext = createContext();
//import CustomHook1 from "./assets/CustomHook1";
//import CustomHook from "./assets/CustomHook";
//import UserData from "./assets/Components/UserData";
//import CrudEg from "./assets/Components/CrudEg";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./assets/Final Task/HomePage"
import AboutPage from "./assets/Final Task/AboutPage"
import ContactPage from "./assets/Final Task/ContactPage"
import Profile from "./assets/Final Task/Profile"
import Navbar from "./assets/Final Task/Navbar"
import Packages from "./assets/Final Task/Packages";
import PackageDetails from "./assets/Final Task/PackageDetails";
import Services from "./assets/Final Task/Services";
import Flights from "./assets/Final Task/Flights";
import Hotels from "./assets/Final Task/Hotels";
import Cabs from "./assets/Final Task/Cabs";
import { BookingProvider } from "./assets/Final Task/BookingContext";


export default function App() {
  //const isLoggedIn = true;
  
      //const users = [
      //{
      //id : 1,
      //name : "Salma Shaik",
      //age : 28,
      //role : "Software Developer",
      //location : "Hyderabad",
      //skills : "HTML, CSS, JavaScript, React.js",
     // },
    //{
    //id : 2,
    //name : "Pasha",
    // : 32,
    //role : "Hr",
    //location : "Hyderabad",
    //skills : "MS Excel",
    //},
    //{
    //id : 3,
    // : "Goutham",
    //age : 31,
    //role : "Software Developer",
    //location : "Hyderabad",
    //skills : "Java, Python, HTML, CSS",
    //},
    //{
    //id : 4,
    //name : "Ammu",
    //age : 24,
    //role : "Frontend Developer",
    //location : "Hyderabad",
    //skills : "HTML, CSS, JavaScript, React.js",
    //},
  //];
 //const [theme, setTheme] = useState("light");

  //const [formData, setFormData] = useState({
    //name: "",
    //email: "",
    //password: "",
    //city: "",
  //});

  //const [errors, setErrors] = useState({});

//  const validateForm = () => {
  //  let newErrors = {};
//
  //  if (!formData.name.trim()) {
    //  newErrors.name = "Name is required";
    //}

    //if (!formData.email.trim()) {
      //newErrors.email = "Email is required";
    //} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      //newErrors.email = "Invalid email";
    //}

   // if (!formData.password.trim()) {
   //   newErrors.password = "Password is required";
   // } else if (formData.password.length < 6) {
   //   newErrors.password = "Minimum 6 characters";
   // }

    //if (!formData.city.trim()) {
     // newErrors.city = "City is required";
    //}

    //setErrors(newErrors);

   // return Object.keys(newErrors).length === 0;
 // };

 /// const handleSubmit = (e) => {
    //e.preventDefault();

   // if (validateForm()) {
     // alert("Form Submitted Successfully");
   // }
  //};

  //const toggleTheme = () => {
    //setTheme(theme === "light" ? "dark" : "light");
 // };
    return (
     //<AppContext.Provider
    // value={{
    //  theme,
     //toggleTheme,
     //formData,
     //setFormData,
    // errors,
     //handleSubmit,
   // }}
  //  >
    
    <div>  
       
    {/* <BrowserRouter>
      <div>
        <Link to = {"/"}>Home |</Link>
        <Link to = {"/about"}>About |</Link>
        <Link to = {"/contact"}>Contact |</Link>
        <Link to = {"/profile"}>Profile |</Link>
        <Link to = {"/services"}>Services </Link>
      </div>
       <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />

      
          <Route path="/services" element={<Services />}>
            <Route path="web-development" element={<WebDevelopment />} />
            <Route path="app-development" element={<AppDevelopment />} />
            <Route path="uiux-design" element={<UiUxDesign />} />
          </Route>
        </Routes>
        </BrowserRouter>}
                <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<Users/>}/>
          
        </Routes>
        </BrowserRouter>
        <BrowserRouter>
        <Routes>
          <Route path ="/" element ={<UseParam/>}/>
          <Route path ="/users/:id" element = {<UseParamEg/>}/> 
        </Routes>
        </BrowserRouter>
       
       {/*
       <Context1/>
        <UseEffectEx/>
        <Validation/>
        <UseRefEx/>
        <UseReducerEg/>
        {<MiniChatApp/>
       <CustomHook1 />
      <UseParam/>
      <UseParamEg/>
      <h1>Users Data</h1>
      <UserData/>
        <CrudEg/>
        isLoggedIn ? <HomePage users={users} /> : <LoginPage />   
        */}
      <BookingProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route
            path="/packages"
            element={<Packages />}
          />

          <Route
            path="/packages/:id"
            element={<PackageDetails />}
          />

          <Route
            path="/services"
            element={<Services />}
          >
            <Route
              path="flights"
              element={<Flights />}
            />

            <Route
              path="hotels"
              element={<Hotels />}
            />

            <Route
              path="cabs"
              element={<Cabs />}
            />
          </Route>

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
   
    </div>
  /*// </AppContext.Provider>*/
  );
}