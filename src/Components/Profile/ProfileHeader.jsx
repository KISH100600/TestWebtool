import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { Alert, Card, Tooltip, Upload } from "antd";
import React, { useState } from "react";
import uploadIcon from "../../assets/Upload.svg";
import "./ProfileHeader.css";
import Edit_Image from "../../assets/profile_Edit.svg";
import CountryFlag from "../Core-Components/CountryFlag";
import { ErrorToastAlert } from "../Toast/Toast";
import TruncateText from "../TruncateText/TruncateText";

const ProfileHeader = ({ setOpenEditModal, profileData: userDetails }) => {
  // const userDetails = profileData?.profileData;
  // const { userData: userDetails } = profileData;

  const details = "TY";

  //This is for ConvertBase64
  const getBase64 = (img, callback) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => callback(reader.result));
    reader.readAsDataURL(img);
  };
  const beforeUpload = (file) => {
    // const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    // if (!isJpgOrPng) {
    // }
    // const isLt2M = file.size / 1024 / 1024 < 2;
    // if (!isLt2M) {
    // }
    // return isJpgOrPng && isLt2M;
    return false;
  };

  //This is for Upload Handle Change
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState();
  const handleChange = (info) => {
    // if (info.file.status === 'uploading') {
    //   setLoading(true);
    //   return;
    // }
    // if (info.file.status === 'done') {
    //   // Get this url from response in real world.
    //   getBase64(info.file.originFileObj, (url) => {
    //     setLoading(false);
    //     setImageUrl(url);
    //   });
    // }
    const file = info.file;
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      ErrorToastAlert("Image must be smaller than 2MB!");
    } else {
      setImageUrl(URL.createObjectURL(file));
    }
  };

  //This is for Upload Image
  const uploadButton = (
    <button
      style={{
        border: 0,
        background: "none",
      }}
      type="button"
    >
      {loading ? <LoadingOutlined /> : <img src={uploadIcon}></img>}
      <div
        style={{
          fontWeight: "400",
          fontSize: "12px",
          lineHeight: "18px",
          letterSpacing: ".01em",
          color: "#29333D",
        }}
      >
        Upload Image
      </div>
    </button>
  );

  //This is profile data
  // const [profileinputs, setProfileinputs] = useState([
  //   {
  //     name:"Jhon Doe",
  //     email:"email@email.com",
  //     workemail:"email@email.com",
  //     phonenumber:"+91 7878786767",
  //     companyname:"Abc Enterprise",
  //     companyprofile:"Exporter",
  //     preferredcurrency:"USD"
  //   }
  // ])
  const getFirstLetter = (str) => {
    if (str && str.length > 0) {
      return str.charAt(0); // or str[0]
    }
    return "";
  };

  return (
    <Card
      style={{
        width: "100%",
      }}
      className="container mx-auto p-0 mob_response profile_header_section"
      id="mobile_margin"
    >
      <div className="row profile_details">
        <div className="col-2" style={{ position: "relative" }}>
          <Upload
            // name="avatar"
            listType="picture-circle"
            className="avatar-uploader"
            showUploadList={false}
            // action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            beforeUpload={beforeUpload}
            onChange={handleChange}
            disabled
            accept=".svg,.png,.jpeg,.jpg"
          >
            {/* {imageUrl ? (
              <img
                src={imageUrl}
                alt="avatar"
                style={{
                  width: "100%",
                  borderRadius: "50%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            ) : ( */}
            <div
              className="d-flex justify-content-center align-items-center"
              style={{
                fontSize: "32px",
                fontWeight: "700",
                color: "black",
                height: "100%",
                width: "100%",
                borderRadius: "50%",
              }}
            >
              {getFirstLetter(userDetails?.userName)}
            </div>
            {/* )} */}
          </Upload>
          <div className="horizontal_line"></div>
        </div>
        <div className="col-10 profile_box d-flex align-items-start">
          <div className="profile_box_1">
            <div className="name_field">
              <p className="m-0">Company Name</p>
              <p className="m-0">
                <TruncateText length={40} text={userDetails.companyName} />
              </p>
            </div>
            <div className="companyname_field">
              <p className="m-0">Country</p>
              <p className="m-0">{userDetails.country}</p>
            </div>
          </div>
          <div className="profile_box_2">
            <div className="email_field">
              <p className="m-0">Email</p>
              <p className="m-0">
                <TruncateText length={50} text={userDetails.email} />
              </p>
            </div>
            <div className="companyprofile_field">
              <p className="m-0">Preferred currency</p>
              <p className="m-0">{userDetails.preferredCurrency}</p>
            </div>
          </div>
          <div className="profile_box_3">
            <div className="workemail_field">
              <p className="m-0">Phone</p>
              <p className="m-0">
                {userDetails.phoneNumber}
                {/* {userDetails?.email.length <= 27 ? (
                                    userDetails?.email
                                  ) : (
                                    <Tooltip placement="topLeft" zIndex={9999} title={userDetails?.email}>
                                      <span role="button">
                                        {userDetails?.email.slice(0,26 ).trim().split("").join("") +
                                          "..."}
                                      </span>
                                    </Tooltip>
                                  )}  */}
              </p>
            </div>
            {/* <div className="prefcurrency_field">
                            <p className='m-0'>Preferred currency</p>
                            <p className='m-0'>USD</p>
                        </div> */}
          </div>
          {/* <div className="profile_box_4">
                        <div className="phone_field">
                            <p className='m-0'>Phone</p>
                            <p className='m-0'>{userDetails?.mobile}</p>    
                        </div>
                    </div> */}
          {/* <div className="edit_icon_box">
                        <img src={Edit_Image} alt="" role='button' onClick={()=>setOpenEditModal(true)} />
                    </div> */}
        </div>
        {/* <div className="col-1">
                        <img src={Edit_Image} alt="" />
                </div> */}
      </div>
    </Card>
  );
};

export default ProfileHeader;
