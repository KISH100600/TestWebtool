import { useEffect } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import Header from "../../Components/Layout/Header";
import { Footer } from "../../Components/Layout/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  LoginRequestDSR,
  LogoutRequest,
} from "../../Redux/Actions/LoginAction";
import { removeAuthToken, setAuthToken } from "../../Configs/App.config";
import { useLoadingContext } from "../../Providers/Loading/LoadingContext";
import LoadingComponent from "../../Providers/Loading/LoadingComponent";

const Home = () => {
  const { userLogedIn, accessToken, dsrAuth } = useSelector(
    (state) => state.Login
  );
  const { token } = useParams();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const dsrScreen = location.pathname.split("/")[2] == "dsr";

  useEffect(() => {
    if (dsrScreen) {
      if (token) {
        dispatch(LoginRequestDSR({ token }));
      } else {
        removeAuthToken();
        navigate("/");
        dispatch(LogoutRequest());
      }
    } else {
      if (!userLogedIn) {
        removeAuthToken();
        navigate("/");
        dispatch(LogoutRequest());
      } else {
        setAuthToken(accessToken);
      }
    }
  }, []);

  const { loading } = useLoadingContext();

  return (
    <div style={{ height: "100vh" }}>
      <div
        style={{ height: "10vh", position: "sticky", top: "0px", zIndex: 99 }}
      >
        <Header />
      </div>
      {loading && <LoadingComponent />}
      {(dsrScreen && dsrAuth) || (!dsrScreen && userLogedIn) ? (
        <div
          style={{
            minHeight: "90vh",
            maxHeight: "90vh",
            backgroundColor: "rgb(243, 245, 247)",
            overflow: "auto",
          }}
        >
          <Outlet />
          <div style={{ maxHeight: "3vh" }}>
            <Footer />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Home;
