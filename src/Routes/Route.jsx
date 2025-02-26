import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home/Home";
import Tours from "../Pages/Tours/Tours";
import About from "../Pages/About/About";
import Blog from "../Pages/Blog/Blog";
import BlogDetails from "../Pages/Blog/BlogDetails";
import Contact from "../Pages/Contact/Contact";
import Login from "../Pages/Auth/Login";
import SignUp from "../Pages/Auth/SignUp";
import ForgotPassword from "../Pages/Auth/ForgotPassword";
import OtpScreen from "../Pages/Auth/OtpScreen";
import Flight from "../Pages/Flight/Flight";
import TourDetails from "../Pages/Tours/TourDetails";
import Insurance from "../Pages/Insurance/Insurance";
import Transfers from "../Pages/Transfers/Transfers";
import PersonalDetails from "../Pages/PersonalDetails/PersonalDetails";
import Faq from "../Pages/FAQ/Faq";
import DashboardLayout from "../Layout/DashboardLayout";
import DashboardAnalysis from "../Components/Dashboard/Dashboard/DashboardAnalysis";
import TourAnalysis from "../Components/Dashboard/Tour/TourAnalysis";
import UserList from "../Components/Dashboard/Users/UserList";
import PaymentHistory from "../Components/Dashboard/Payment/PaymentHistory";
import UserDetails from "../Components/Dashboard/Users/UserDetails";
import Policy from "../Pages/Policy/Policy";
import BlogList from "../Components/Dashboard/blog/BlogList";
import UpdateBlog from "../Components/Dashboard/blog/UpdateBlog";
import PackageList from "../Components/Dashboard/Package/PackageList";
import CreatePackage from "../Components/Dashboard/Package/CreatePackage";
import SignupOtp from "../Pages/Auth/SignupOtp";
import UserProfile from "../Pages/Profile/UserProfile";
import Header from "../Components/Dashboard/Header/Header";
import UpdatePackage from "../Components/Dashboard/Package/UpdatePackage";
import ContactsTable from "../Components/Dashboard/Contact/ContactsTable ";
import OrderList from "../Components/Dashboard/Orders/OrderList";
import AddCountry from "../Components/Dashboard/AddCountry/AddCountry";
import AddContent from "../Components/Dashboard/AddContent/AddContent";
import Checkout from "../Pages/checkout/Checkout";
import UploadShorts from "../Components/Dashboard/uploadShorts/UploadShorts";
import CreateBlog from "../Components/Dashboard/blog/CreateBlog";
import CountryList from "../Components/Dashboard/AddCountry/CountryList";
import { ProtectedRoute } from "./RouteProtection";
import NewsLetter from "../Components/Dashboard/NewsLetter/NewsLetter";
import UpdateFooter from "../Components/Dashboard/Footer/UpdateFooter";
import UpdateApproach from "../Components/Dashboard/Approach/updateApproach";
import UpdateFAQ from "../Components/Dashboard/FAQ/updateFAQ";
import UpdateWhyUs from "../Components/Dashboard/whyUs/updateWhyUs";
import UpdatePolicy from "../Components/Dashboard/Policy/updatePolicy";
import UpdateAuthBanners from "../Components/Dashboard/auth/UpdateAuthBanners";
import AllCountries from "../Pages/Tours/AllCountries";
import CountryDetails from "../Components/Dashboard/AddCountry/CountryDetails";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/tours",
        element: <Tours />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/countries",
        element: <AllCountries />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/tours/:id",
        element: <TourDetails />,
      },
      {
        path: "/tours/country/:id",
        element: <Tours />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/blog/:id",
        element: <BlogDetails />,
      },
      {
        path: "/policy",
        element: <Policy />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/profile/:id",
        element: <UserProfile />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute role="admin">
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardAnalysis />,
      },
      {
        path: "tour-list",
        element: <TourAnalysis />,
      },
      {
        path: "user-list",
        element: <UserList />,
      },
      {
        path: "user-list/:id",
        element: <UserDetails />,
      },
      {
        path: "order-list",
        element: <OrderList />,
      },
      {
        path: "package",
        element: <PackageList />,
      },
      {
        path: "package/update/:id",
        element: <UpdatePackage />,
      },
      {
        path: "package/create/new",
        element: <CreatePackage />,
      },
      {
        path: "payment",
        element: <PaymentHistory />,
      },
      {
        path: "blog-list",
        element: <BlogList />,
      },
      {
        path: "blog-list/:id",
        element: <BlogDetails />,
      },
      {
        path: "blog-list/create/new",
        element: <CreateBlog />,
      },
      {
        path: "blog-list/update/:id",
        element: <UpdateBlog />,
      },
      {
        path: "header",
        element: <Header />,
      },
      {
        path: "contact",
        element: <ContactsTable />,
      },
      {
        path: "newsLetter",
        element: <NewsLetter />,
      },
      {
        path: "country",
        element: <CountryList />,
      },
      {
        path: "country/create/new",
        element: <AddCountry />,
      },
      {
        path: "country/update/:id",
        element: <CountryDetails />,
      },
      {
        path: "addContent",
        element: <AddContent />,
      },
      {
        path: "uploadShorts",
        element: <UploadShorts />,
      },
      {
        path: "updateFooter",
        element: <UpdateFooter />,
      },
      {
        path: "updateWhyUs",
        element: <UpdateWhyUs />,
      },
      {
        path: "updateApproach",
        element: <UpdateApproach />,
      },
      {
        path: "updateFAQ",
        element: <UpdateFAQ />,
      },
      {
        path: "updatePolicy",
        element: <UpdatePolicy />,
      },
      {
        path: "updateAuthBanners",
        element: <UpdateAuthBanners />,
      },
    ],
  },

  {
    path: "/checkout",
    element: <Checkout />,
  },
  {
    path: "/flight/:id",
    element: <Flight />,
  },
  {
    path: "/insurance/:id",
    element: <Insurance />,
  },
  {
    path: "/transfers/:id",
    element: <Transfers />,
  },
  {
    path: "/personalDetails",
    element: <PersonalDetails />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/otp",
    element: <OtpScreen />,
  },
  {
    path: "/signotp",
    element: <SignupOtp />,
  },
]);
