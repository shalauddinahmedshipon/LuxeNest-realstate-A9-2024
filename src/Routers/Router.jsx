import {
  createBrowserRouter,
  
} from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Blogs from "../pages/Blogs";
import UpdateProfile from "../pages/UpdateProfile";
import Contact from "../pages/Contact";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";
import ViewProperty from "../pages/ViewProperty";
import UserProfile from "../pages/UserProfile";
import PrivateRoute from "./PrivateRoute";
import Error from "../pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement:<Error></Error>,
    children:[
      {
        path:"/",
        element:<Home></Home>,
        loader: ()=> fetch("/luxuryData.json"),
        
      },
      {
        path:"/view-property/:id",
        element:<PrivateRoute><ViewProperty></ViewProperty></PrivateRoute>,
        loader: ()=> fetch("/luxuryData.json")
      },
      {
        path:"/about",
        element:<About></About>
      },
      {
        path:"/blogs",
        element:<Blogs></Blogs>,
        loader: ()=> fetch("/blogsData.json")
      },
      {
        path:"/update-profile",
        element:<PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>
      },
      {path:"/user-profile",
      element:<PrivateRoute><UserProfile></UserProfile></PrivateRoute>

      },
      {
        path:"/contact",
        element:<PrivateRoute><Contact></Contact></PrivateRoute>
      },
      {
        path:"/sign-in",
        element:<SignIn></SignIn>
      },
      {
        path: "/sign-up",
        element: <SignUp></SignUp>
      }
    ]
  },
]);

export default router;