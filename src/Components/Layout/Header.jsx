import { Box, Button, Typography } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import CloseIcon from "@mui/icons-material/Close";
import { NavLink, useNavigate } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import Cookies from "js-cookie";
import { Dropdown } from "antd";
import { useDispatch, useSelector } from "react-redux";
import "./Header.css";
import { navigationConfigs } from "../../Configs/Navigation.config";
import { LogoutRequest } from "../../Redux/Actions/LoginAction";
import { Logo } from "../../assets";
import { removeAuthToken } from "../../Configs/App.config";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { FaRegUser } from "react-icons/fa";

const linkStyle = {
  textDecoration: "none",
};

const navLinkStyle = (isActive) => ({
  fontSize: "15px",
  fontWeight: "400",
  color: isActive ? "white" : "rgba(255, 255, 255, 0.5)",
  padding: "20px",
  "&:hover": {
    color: "white",
  },
});
const Header = ({ hideNavLinks }) => {
  const navigate = useNavigate();

  const { loginUserData } = useSelector((state) => state.Login);
  const { themeDetails } = useSelector((state) => state.Theme);

  const FirstLetter = loginUserData?.userName?.charAt(0);
  const dispatch = useDispatch();
  const handleLogout = async () => {
    removeAuthToken();
    dispatch(LogoutRequest({}));
    await Cookies.remove("jwtToken");
    await Cookies.remove("loginInfo");
    await Cookies.remove("profileToken");
    localStorage.removeItem("store");
    navigate("/");
  };

  const items = [
    {
      key: "1",
      label: (
        <NavLink
          to="profile"
          className="text-decoration-none "
          style={{
            fontSize: "14px",
            fontWeight: "400",
            letterSpacing: ".01em",
            color: "black",
            lineHeight: "27px",
            width: "100%",
            textAlign: "left",
            display: "flex",
            justifyContent: "left",
            paddingInline: "2vw",
          }}
        >
          <AccountCircleIcon
            sx={{ fontSize: "23px", color: "#384656" }}
            className="me-3"
          />
          Profile
        </NavLink>
      ),
    },
    {
      key: "2",
      label: (
        <NavLink
          className="text-decoration-none "
          style={{
            fontSize: "14px",
            fontWeight: "400",
            letterSpacing: ".01em",
            color: "black",
            lineHeight: "27px",
            width: "100%",
            textAlign: "left",
            display: "flex",
            justifyContent: "left",
            paddingInline: "2vw",
          }}
          onClick={() => handleLogout()}
        >
          <LogoutIcon
            sx={{ fontSize: "23px", color: "#384656" }}
            className="me-3"
          />
          Logout
        </NavLink>
      ),
    },
  ];

  return (
    <div
      className="d-flex justify-content-between"
      style={{
        position: "sticky",
        top: 0,
        minWidth: "100%",
        width: "100%",
        height: "100%",
        zIndex: "1000",
        overflowY: "hidden",
        background: themeDetails.primaryBackgroundColor,
        padding: "20px  ",
        borderBottom: "1px solid #29333d",
      }}
    >
      <div className="d-flex" style={{ alignItems: "center" }}>
        <div className="align-content-center">
          <NavLink
            to={loginUserData.modules ? loginUserData.modules[0].path : "/"}
            className="text-decoration-none "
            style={{
              fontSize: "14px",
              fontWeight: "400",
              letterSpacing: ".01em",
              color: "black",
              lineHeight: "27px",
              width: "100%",
              textAlign: "left",
              display: "flex",
              justifyContent: "left",
              paddingInline: "2vw",
            }}
          >
            <img
              src={
                loginUserData?.companyLogo
                  ? "data:image/jpeg;base64," + loginUserData.companyLogo
                  : Logo
              }
              alt="Logo"
              style={{ cursor: "pointer", width: "15vw", height: "7vh" }}
            />
          </NavLink>
        </div>
        {!hideNavLinks && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              marginLeft: "auto",
              paddingLeft: "20px",
            }}
          >
            {/* Navigation links */}

            {(loginUserData?.modules
              ? loginUserData.modules
              : navigationConfigs
            ).map((navigationItem) => {
              return (
                <NavLink
                  key={navigationItem.path}
                  to={navigationItem.path}
                  style={linkStyle}
                  onClick={(e) => {
                    if (window.location.pathname === navigationItem.path) {
                      e.preventDefault(); // Prevent navigation if already active
                    }
                  }}
                >
                  {({ isActive }) => (
                    <Typography sx={navLinkStyle(isActive)}>
                      {navigationItem.label}
                    </Typography>
                  )}
                </NavLink>
              );
            })}
          </Box>
        )}
      </div>
      <div
        className="d-flex align-items-center"
        style={{ justifyContent: "space-between", gap: "25px" }}
      >
        {hideNavLinks ? (
          <div
            style={{
              width: "15vw",
              display: "flex",
              justifyContent: "space-around",
            }}
          >
            <Button
              variant="outlined"
              style={{
                color: "#fff",
                borderColor: "#fff",
                textTransform: "none",
              }}
              onClick={() => window.history.back()}
              startIcon={<ArrowBackIcon />}
            >
              Back
            </Button>
            <Button
              variant="outlined"
              style={{
                color: "#fff",
                borderColor: "#fff",
                textTransform: "none",
              }}
              startIcon={<FaRegUser />}
              onClick={() => navigate("/")}
            >
              Login
            </Button>
          </div>
        ) : (
          <Dropdown
            menu={{
              items,
            }}
            placement="bottomRight"
            arrow={{
              pointAtCenter: true,
            }}
            trigger={["click"]}
          >
            <div
              style={{
                backgroundColor: themeDetails.buttonColor,
                width: "43px",
                height: "41px",
                borderRadius: "50%",
                alignSelf: "center",
                alignContent: "center",
              }}
              role="button"
              className="justify-text-center align-content-center"
            >
              <Typography
                sx={{
                  color: "white",
                  fontFamily: "Lato",
                  fontSize: "16px",
                  fontWeight: "400",
                  textAlign: "center",
                }}
              >
                {FirstLetter}
              </Typography>
            </div>
          </Dropdown>
        )}
      </div>
    </div>
  );
};

export default Header;
