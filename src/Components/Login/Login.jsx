import { useState, useEffect } from "react";

import logo from "../../assets/logLogo.svg";
import wall from "../../assets/LogWall.jpg";
import "./Login.css";
import { Input, Checkbox } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { EyeInvisibleFilled, EyeFilled } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";
import { InitialRequest, LoginRequest } from "../../Redux/Actions/LoginAction";
import ProgressButton from "../Button/ProgressButton";
import { setAuthToken } from "../../Configs/App.config";

const Login = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onChange = (e) => {
    setRememberMe(e.target.checked);
  };

  const { userLogedIn, loginLoading, accessToken, saasId, loginUserData } =
    useSelector((state) => state.Login);

  const formik = useFormik({
    initialValues: {
      // saas_id: "",
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      // saas_id: Yup.string().required("Please enter Saas Id"),
      username: Yup.string().required("Please enter Username"),
      password: Yup.string().required("Please enter Password"),
    }),
    onSubmit: (values) => {
      Cookies.remove("loginInfo");
      Cookies.remove("jwtToken");
      // if (rememberMe) {
      //   Cookies.set("loginInfo", JSON.stringify(values));
      // }
      dispatch(LoginRequest({ values, rememberMe }));
    },
  });
  // useEffect(() => {
  //   const savedLoginData = Cookies.get("loginInfo");
  //   if (savedLoginData) {
  //     const loginData = JSON.parse(savedLoginData);
  //     if (loginData) {
  //       formik.setValues({
  //         username: loginData["username"],
  //         password: loginData["password"],
  //       });
  //       dispatch(UserVerifyRequest({ values: loginData }));
  //       setRememberMe(true);
  //     }
  //   }
  // }, []);

  // useEffect(() => {
  //   if (userVerified && verificationToken) {
  //     // const modifiedValues = {
  //     //   ...formValues,
  //     //   password: verificationToken,
  //     // };
  //     Cookies.set("verificationToken", JSON.stringify(verificationToken));
  //     navigate(
  //       `/NXT/shipment?id=${formik.values.username}&token=${verificationToken}`
  //     );
  //     // dispatch(LoginRequest({ values: modifiedValues }));
  //   }
  // }, [userVerified]);

  useEffect(() => {
    dispatch(InitialRequest({}));

    if (userLogedIn) {
      Cookies.set("jwtToken", accessToken);
      setAuthToken(accessToken, saasId);
      navigate(
        loginUserData.modules?.length
          ? `/NXT/${loginUserData.modules[0].path}`
          : `/NXT`
      );
    }
  }, [userLogedIn]);

  return (
    <div className="login-container">
      <div className="login-image">
        <img src={wall} alt="Wall" />
      </div>
      <div className="mx-auto login-form-container">
        <div className="pt-3 login-form" style={{ width: "100%" }}>
          <div>
            <img src={logo} alt="Logo" />
          </div>
          {/* {forgotPwd ? (
            <Forgot setForgotPwd={setForgotPwd} />
          ) : ( */}
          <div className="login-form">
            <div className="loginheader">Welcome to Webtool</div>
            <form onSubmit={formik.handleSubmit}>
              <div className="mt-5"></div>
              {/* <div className="mt-5">
                <div className="inputLabel">
                  SaaS Id
                  <span
                    className={` ${
                      formik.touched.saas_id && formik.errors.saas_id
                        ? "input-error1"
                        : "inputLabel1"
                    }`}
                  >
                    *
                  </span>
                </div>
                <Input
                  name="saas_id"
                  placeholder="SaaS Id"
                  className={`mt-2 ${
                    formik.touched.saas_id && formik.errors.saas_id
                      ? "input-error"
                      : ""
                  }`}
                  size="large"
                  style={{
                    width: "100%",
                    height: "45px",
                    fontSize: "14px",
                  }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.saas_id}
                />
                {formik.touched.saas_id && formik.errors.saas_id ? (
                  <div className="error">{formik.errors.saas_id}</div>
                ) : null}
              </div> */}
              <div className="mt-4">
                <div className="inputLabel">
                  Username
                  <span
                    className={` ${
                      formik.touched.username && formik.errors.username
                        ? "input-error1"
                        : "inputLabel1"
                    }`}
                  >
                    *
                  </span>
                </div>
                <Input
                  name="username"
                  placeholder="Username"
                  className={`mt-2 ${
                    formik.touched.username && formik.errors.username
                      ? "input-error"
                      : ""
                  }`}
                  size="large"
                  style={{ width: "100%", height: "45px", fontSize: "14px" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.username}
                />
                {formik.touched.username && formik.errors.username ? (
                  <div className="error">{formik.errors.username}</div>
                ) : null}
              </div>
              <div className="mt-4 pswdinput">
                <div className="inputLabel">
                  Password
                  <span
                    className={` ${
                      formik.touched.password && formik.errors.password
                        ? "input-error1"
                        : "inputLabel1"
                    }`}
                  >
                    *
                  </span>
                </div>
                <Input.Password
                  name="password"
                  placeholder="Password"
                  className={`mt-2 ${
                    formik.touched.password && formik.errors.password
                      ? "input-error"
                      : ""
                  }`}
                  size="large"
                  style={{ width: "100%", height: "45px", fontSize: "14px" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  iconRender={(visible) =>
                    visible ? <EyeFilled /> : <EyeInvisibleFilled />
                  }
                />
                {formik.touched.password && formik.errors.password ? (
                  <div className="error">{formik.errors.password}</div>
                ) : null}
              </div>
              <div className="mt-4">
                <Checkbox
                  onChange={onChange}
                  className="checkText"
                  checked={rememberMe}
                >
                  <span className="checkText">Remember me?</span>
                </Checkbox>
              </div>
              <div className="mt-4 mx-auto d-flex justify-content-center">
                <ProgressButton
                  label={"Sign In"}
                  size={"20px"}
                  type={"submit"}
                  color={"#ffffff"}
                  loadingStatus={loginLoading}
                />
              </div>
            </form>
            <div
              style={{ fontWeight: 500, fontSize: "16px", cursor: "pointer" }}
              className="mt-3 text-center"
              onClick={() => navigate("/forgotPassword")}
            >
              Forgot your Password?
            </div>
          </div>
          {/* )} */}
        </div>
      </div>
    </div>
  );
};

export default Login;
