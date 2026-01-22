// routesConfig.js
import Home from "./Pages/Home/Home";
import Shipments from "./Pages/Shipments/Shipments";
import RecentBooking from "./Pages/QuickBooking/RecentBooking";
import Inbox from "./Components/Inbox/Inbox";
import Quotation from "./Pages/Quotations/Quotations";
import FindNewRate from "./Pages/Quotations/Quotations";
import ProfileBase from "./Components/Profile/ProfileBase";
import Quick from "./Pages/QuickBooking/Quick";
import Login from "./Components/Login/Login";
import { Navigate, useNavigate } from "react-router-dom";
import Invoice from "./Pages/Invoice/Invoice";

// Your protected route wrapper as a component
import { useDispatch, useSelector } from "react-redux";
import { ErrorToastAlert } from "./Components/Toast/Toast";
import WMSModule from "./Pages/WMS/WMS";
import { LogoutRequest } from "./Redux/Actions/LoginAction";
import {
  httpInstance,
  removeAuthToken,
  setAuthToken,
} from "./Configs/App.config";
import Tracking from "./Pages/Tracking/Tracking";
import DSRReport from "./Pages/Shipments/DSRReport";
import ForgotPassword from "./Components/Login/Forgot";
import POMS from "./Pages/POMS/POMS";
import ContainersHome from "./Pages/Containers/Containers";
import SailingSchedules from "./Pages/SailingSchedules/SailingSchedules";

function ProtectedRoute({ children }) {
  const { userLogedIn, accessToken, saasId } = useSelector(
    (state) => state.Login
  );
  const dispatch = useDispatch();
  const navigation = useNavigate();

  // if (!userVerified || !userLogedIn) {
  //   const { id, token } = parseUrlParams();

  //   if (!id && !token) {
  //     ErrorToastAlert("User Not LoggedIn!", "error");
  //     return <Navigate to="/" replace />;
  //   } else {
  //     const dispatch = useDispatch();
  //     dispatch(LoginRequest({ sUsername: id, spassword: token }));
  //     return children;
  //   }
  // }

  if (!userLogedIn) {
    return <Navigate to="/" replace />;
  }
  httpInstance.interceptors.response.use(
    function (config) {
      return config;
    },
    function (error) {
      if (error.response) {
        switch (error.response.status) {
          case 500:
            ErrorToastAlert("Internal Server Error!");
            break;

          case 400:
            break;
          case 401: {
            ErrorToastAlert("Authentication Expired!");
            removeAuthToken();
            dispatch(LogoutRequest({}));
            localStorage.removeItem("store");
            navigation("/");
            // window.location.reload();
            break;
          }
          case 403: {
            const apiEndPoint = error.request.responseURL.split("/");
            ErrorToastAlert(
              "Issue with " + apiEndPoint[apiEndPoint.length - 1] + " API"
            );
          }
        }
        return error;
      }
    }
  );
  setAuthToken(accessToken, saasId);

  return children;
}

const routes = [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/NXT",
    element: <Home />,
    children: [
      {
        path: "shipments",
        element: (
          <ProtectedRoute>
            <Shipments />
          </ProtectedRoute>
        ),
      },
      {
        path: "containers",
        element: (
          <ProtectedRoute>
            <ContainersHome />
          </ProtectedRoute>
        ),
      },
      {
        path: "dsrReport",
        element: (
          <ProtectedRoute>
            <DSRReport />
          </ProtectedRoute>
        ),
      },
      {
        path: "recentBooking",
        element: (
          <ProtectedRoute>
            <RecentBooking />
          </ProtectedRoute>
        ),
      },
      {
        path: "inbox",
        element: (
          <ProtectedRoute>
            <Inbox />
          </ProtectedRoute>
        ),
      },
      {
        path: "invoice",
        element: (
          <ProtectedRoute>
            <Invoice />
          </ProtectedRoute>
        ),
      },
      {
        path: "quotations",
        element: (
          <ProtectedRoute>
            <Quotation />
          </ProtectedRoute>
        ),
      },
      {
        path: "findnewrate",
        element: (
          <ProtectedRoute>
            <FindNewRate />
          </ProtectedRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfileBase />
          </ProtectedRoute>
        ),
      },
      {
        path: "quickBooking",
        element: (
          <ProtectedRoute>
            <Quick />
          </ProtectedRoute>
        ),
      },
      {
        path: "wmsModule",
        element: (
          <ProtectedRoute>
            <WMSModule />
          </ProtectedRoute>
        ),
      },
      {
        path: "poms",
        element: (
          <ProtectedRoute>
            <POMS />
          </ProtectedRoute>
        ),
      },
      {
        path: "sailingSchedules",
        element: (
          <ProtectedRoute>
            <SailingSchedules />
          </ProtectedRoute>
        ),
      },
      {
        path: "dsr/:token",
        element: <DSRReport />,
      },
      { path: "", element: <Navigate to={"shipments"} /> },
    ],
  },
  {
    path: "/tracking",
    element: <Tracking />,
  },
  {
    path: "/tracking/:hblNo",
    element: <Tracking />,
  },
  {
    path: "/forgotPassword",
    element: <ForgotPassword />,
  },
  {
    path: "*",
    element: <Login />,
  },
];

export default routes;
