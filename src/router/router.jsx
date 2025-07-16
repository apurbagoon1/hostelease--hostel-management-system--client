import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import PrivateRoute from "../routes/PrivateRoute";
import Checkout from "../pages/Checkout/Checkout";
import AdminRoute from "../routes/AdminRoute";
import AdminLayout from "../layouts/AdminLayout";
import ManageUsers from "../pages/Admin/ManageUsers";
import AdminProfile from "../pages/Admin/AdminProfile";
import AddMeal from "../pages/Admin/AddMeal";
import MealDetail from "../pages/Meal/MealDetail";
import MealsPage from "../pages/Meal/MealsPage";
import AllMeals from "../pages/Admin/AllMeals";
import AllReviews from "../pages/Admin/AllReviews";
import ServeMeals from "../pages/Admin/ServeMeals";
import UpcomingMeals from "../pages/Admin/UpcomingMeals";
import UpcomingMeal from "../pages/Meal/UpcomingMeal";
import UserLayout from "../layouts/UserLayout"
import MyProfile from "../pages/User/MyProfile";
import RequestedMeals from "../pages/User/RequestedMeals";
import MyReviews from "../pages/User/MyReviews";
import PaymentHistory from "../pages/User/PaymentHistory";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
               path: "meals",
               Component: MealsPage,
            },
            {
                path: "meal/:id",
                Component: MealDetail,
            },
            {
                path: "upcomingMeals",
                Component: UpcomingMeal,
            },
            {
                path: "checkout/:packageName",
                element: <PrivateRoute><Checkout></Checkout></PrivateRoute>
            }
        ]
    },
    {
        path: "/",
        Component: AuthLayout,
        children: [
            {
                path: "login",
                Component: Login,
            },
            {
                path: "register",
                Component: Register,
            },
            {
                path: "forgot-password",
                Component: ForgotPassword,
            },
        ],
    },
    {
        path: "/admin",
        element: <AdminRoute><AdminLayout></AdminLayout></AdminRoute>,
        children: [
            {
                index: true,
                Component: AdminProfile,
            },
            {
                path: "manage-users",
                Component: ManageUsers,
            },
            {
                path: "add-meal",
                Component: AddMeal,
            },
            {
                path: "all-meals",
                Component: AllMeals,
            },
            {
                path: "all-reviews",
                Component: AllReviews,
            },
            {
                path: "serve-meals",
                Component: ServeMeals,
            },
            {
                path: "upcoming-meals",
                Component: UpcomingMeals,
            }

        ]
    },
    {
        path: "/dashboard",
        element: <PrivateRoute><UserLayout></UserLayout></PrivateRoute>,
        children: [
            {
                index: true,
                Component: MyProfile,
            },
            {
                path: "requested-meals",
                Component: RequestedMeals,
            },
            {
                path: "my-reviews",
                Component: MyReviews,
            },
            {
                path: "payment-history",
                Component: PaymentHistory,
            }
        ]
    }
]);