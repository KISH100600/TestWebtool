import { Link, useNavigate } from "react-router-dom";
import { Input, Button } from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { ForgotPswdRequest } from "../../Redux/Actions/ForgotPswdAction";
import styled from "styled-components";
import "./Login.css";
import logo from "../../assets/logLogo.svg";
import wall from "../../assets/LogWall.jpg";
import LoadingComponent from "../../Providers/Loading/LoadingComponent";
import ProgressButton from "../Button/ProgressButton";

const ForgotPassword = () => {
  const { themeDetails } = useSelector((state) => state.Theme);

  const StyledCard = styled(Button)`
    .ant-card-head .ant-tabs-ink-bar {
      background-color: ${themeDetails.primaryBackgroundColor} !important;
    }
  `;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.forgot);
  const formik = useFormik({
    initialValues: {
      email_phoneno: "",
      // saasId: "",
    },
    validationSchema: Yup.object({
      email_phoneno: Yup.string().required("Please enter Username"),
      // saasId: Yup.string().required("Please enter Saas ID"),
    }),
    onSubmit: (values) => {
      dispatch(ForgotPswdRequest({ values }));
    },
  });
  return (
    <div className="login-container">
      {loading ? <LoadingComponent /> : null}
      <div className="login-image">
        <img src={wall} alt="Wall" />
      </div>
      <div className="mx-auto login-form-container">
        <div className="pt-3 login-form" style={{ width: "100%" }}>
          <div>
            <img src={logo} alt="Logo" />
          </div>
          <div>
            <div className="loginheader mt-5">Forgot Password</div>
            <div className="logLink" style={{ color: "#A7A9C0" }}>
              Back to &nbsp;
              <Link
                to=""
                onClick={() => navigate("/")}
                style={{ color: themeDetails.primaryBackgroundColor }}
              >
                Login
              </Link>
            </div>
            <form onSubmit={formik.handleSubmit}>
              {/* <div className="mt-4">
                <div className="inputLabel">
                  Saas ID
                  <span
                    className={` ${
                      formik.touched.saasId && formik.errors.saasId
                        ? "input-error1"
                        : "inputLabel1"
                    }`}
                  >
                    *
                  </span>
                </div>
                <Input
                  name="saasId"
                  placeholder="Saas ID"
                  className={`mt-2 ${
                    formik.touched.saasId && formik.errors.saasId
                      ? "input-error"
                      : ""
                  }`}
                  size="large"
                  style={{ width: "100%", height: "45px", fontSize: "14px" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.saasId}
                />
                {formik.touched.saasId && formik.errors.saasId ? (
                  <div className="error">{formik.errors.saasId}</div>
                ) : null}
              </div> */}
              <div className="mt-3">
                <div className="inputLabel">
                  Username
                  <span
                    className={` ${
                      formik.touched.email_phoneno &&
                      formik.errors.email_phoneno
                        ? "input-error1"
                        : "inputLabel1"
                    }`}
                  >
                    *
                  </span>
                </div>
                <Input
                  name="email_phoneno"
                  placeholder="Username"
                  className={`mt-2 ${
                    formik.touched.email_phoneno && formik.errors.email_phoneno
                      ? "input-error"
                      : ""
                  }`}
                  size="large"
                  style={{ width: "100%", height: "45px", fontSize: "14px" }}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email_phoneno}
                />
                {formik.touched.email_phoneno && formik.errors.email_phoneno ? (
                  <div className="error">{formik.errors.email_phoneno}</div>
                ) : null}
              </div>
              <div className="mt-3 mx-auto d-flex justify-content-center">
                <ProgressButton
                  label={"Get Password"}
                  type="primary"
                  color={"#ffffff"}
                />
              </div>
              <div
                style={{ fontWeight: 500, fontSize: "12px" }}
                className="mt-4"
              >
                Enter your Username. We will send password to your email
                address.
              </div>
            </form>
            {/* <SendOtp
        open={otp}
        close={() => setOtp(false)}
        setForgotPwd={setForgotPwd}
      /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
