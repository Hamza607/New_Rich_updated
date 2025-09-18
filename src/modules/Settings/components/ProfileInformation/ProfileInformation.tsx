import {
  Box,
  Button,
  Text,
  Textarea,
  TextInput,
  Image,
  InputLabel,
  Flex,
  Loader,
  Badge,
  Divider,
} from "@mantine/core";
import { FaArrowLeft } from "react-icons/fa";
// import Banner from "../../../../assets/yraccount-Images/banner.jpg";
import {
  IconCalendar,
  // IconChevronDown,
  IconInfoCircle,
  IconMail,
  IconRosetteDiscountCheckFilled,
} from "@tabler/icons-react";
import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
// import { useDisclosure } from "@mantine/hooks";
// import Verify from "../../../../assets/yraccount-Images/Verification.png";
// import GetVeryFicationModal from "./Partial/GetVeryFicationModal";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import success from "../../../../assets/images/success.png";
import failed from "../../../../assets/images/incorrecticon.svg";
// import countryList from "country-list";

import { CommonNotification } from "../../../../components/CommonNotifications/CommonNotification";
import { Notifications } from "@mantine/notifications";
import { userSettingService } from "../../../../services/UserSettingService";
import { useAuth } from "../../../../context/AuthContext";
import { format } from "date-fns";
import { feedService } from "../../../../services/FeedService";
import { PhoneInput } from "react-international-phone";

// Define the ref type
export interface ProfileInformationRef {
  submitForm: () => void;
}

export interface ProfileInformationProps {
  setSelectedOption?: (option: string) => void;
  setUnsavedChanges?: (changes: boolean) => void;
}

const ProfileInformation = forwardRef<
  ProfileInformationRef,
  ProfileInformationProps
>(({ setSelectedOption, setUnsavedChanges }: any, ref) => {
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();
  // const [opened, { open, close }] = useDisclosure(false);
  const [imageUploadKey, setImageUploadKey] = useState<any>(null);
  const [profileUploadKey, setProfileUploadKey] = useState<any>(null);
  const [loaderbtn, setLoaderbtn] = useState<any>(false);

  // const [userData, setUserData] = useState<any>([]);
  const { currentUser, setCurrentUser } = useAuth();
  // const countries = countryList.getData().map((country: any) => ({
  //   code: country.code,
  //   name: country.name,
  // }));
  // const handleUserData = async () => {
  //   try {
  //     const response = await userSettingService.fetchUserData(currentUser.id);
  //     setUserData(response.data);

  //     return response;
  //   } catch (error) {
  //     console.log("something went wrong");
  //   }
  // };

  // useEffect(() => {
  //   handleUserData();
  // }, []);

  const validationSchema = Yup.object({
    first_name: Yup.string()
      .min(2, "First Name must be at least 2 characters")
      .max(50, "First Name cannot exceed 50 characters")
      .required("First Name is required"),
    last_name: Yup.string()
      .min(2, "Last Name must be at least 2 characters")
      .max(50, "Last Name cannot exceed 50 characters")
      .required("Last Name is required"),
    user_name: Yup.string()
      .min(4, "User_name must be at least 4 characters")
      .required("User_name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    // phone: Yup.string()
    //   .matches(/^[0-9]+$/, "Phone number must be digits only")
    //   .min(10, "Phone number must be at least 10 digits")
    //   .max(10, "Phone number must be  10 digit")
    //   .required(),
    dob: Yup.string()
      .matches(
        /^\d{4}-\d{2}-\d{2}$/,
        "Date of birth must be in YYYY-MM-DD format"
      )
      .required("Date of birth is required"),
    bio: Yup.string().max(275, "Bio cannot exceed 275 characters").optional(),
  });

  // Initialize Formik
  const formik = useFormik({
    initialValues: {
      first_name: currentUser?.first_name || "",
      last_name: currentUser?.last_name || "",
      user_name: currentUser?.user_name || "",
      email: currentUser?.email || "",
      phone: currentUser?.phone_number || "",
      dob: currentUser?.dob
        ? format(new Date(currentUser.dob), "yyyy-MM-dd")
        : "",
      bio: currentUser?.bio || "",
      cover_dp: imageUploadKey?.db_value || "",
      dp: profileUploadKey?.db_value || "",
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        const updatedValues = { ...values };

        // Remove `cover_dp` if it's an empty string (no new image uploaded)
        if (!updatedValues.cover_dp) {
          delete updatedValues.cover_dp;
        }

        // Remove `dp` if it's an empty string (no new profile image uploaded)
        if (!updatedValues.dp) {
          delete updatedValues.dp;
        }
        setLoaderbtn(true);
        const response = await userSettingService.handleProfile(updatedValues);
        console.log("🚀 ~ onSubmit: ~ response:", response);
        if (response) {
          // Get current user from localStorage
          const storedUser = localStorage.getItem("currentUser");
          if (storedUser) {
            const currentUser = JSON.parse(storedUser);

            // Ensure response contains membership details
            if (response.data) {
              currentUser.cover_dp = response.data.cover_dp;
              currentUser.dp = response.data.dp;
              currentUser.first_name = response.data.first_name;
              currentUser.last_name = response.data.last_name;
              currentUser.user_name = response.data.user_name;
              currentUser.phone_number = response.data.phone;
            } else {
              console.warn("API response does not contain ");
            }

            // Save updated user back to localStorage
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
            setCurrentUser(currentUser);
          }
        }
      } catch (error) {
      } finally {
        setLoaderbtn(false);
      }

      try {
        CommonNotification({
          title: "Successfully Save",
          message: "User Profile updated",
          iconSrc: success,
          color: "green",
        });
        // setSelectedOption("");
      } catch (error) {
        console.error("Error updating profile:", error);
        CommonNotification({
          title: "Failed to update profile",
          message: "Failed to update profile.",
          iconSrc: failed,
          color: "#23282C",
        });
      }
    },
  });

  useEffect(() => {
    setUnsavedChanges(formik.dirty);
  }, [formik?.dirty]);

  const handleCoverUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;

    // Create FormData object
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await feedService.uploadFilePost(formData);
      setImageUploadKey(response.data);
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  const handleProfileUpload = async (event: any) => {
    const file = event.target.files[0];
    if (!file) return;

    // Create FormData object
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await feedService.uploadFilePost(formData);
      setProfileUploadKey(response.data);
      return response;
    } catch (error) {
      console.log("something went wrong");
    }
  };

  // Expose the submit function to the parent component
  useImperativeHandle(ref, () => ({
    submitForm: () => {
      formik.handleSubmit();
    },
  }));

  return (
    <Box className="main-container">
      <Box className="back-container" pt={24}>
        <Box
          className="back-button"
          onClick={() => {
            navigate("/settings");
          }}
          pl={"2px"}
        >
          <Box className="arrow-left" pl={8}>
            <FaArrowLeft fontSize={14} color="#667085" />
          </Box>
          <Text
            className="text-back"
            style={{ paddingBlock: "10px", paddingLeft: "10px" }}
          >
            Your account
          </Text>
        </Box>
      </Box>

      <Box className="profile-header">
        <Box
          onClick={() => {
            const inputElement = document.getElementById("coverDpInput");
            if (inputElement) {
              inputElement.click();
            }
          }}
        >
          <Image
            h={138}
            src={
              imageUploadKey?.display_value
                ? imageUploadKey?.display_value
                : currentUser.cover_dp
            }
            alt="Cover"
            className="cover-image"
          />
          <Button
            variant="subtle"
            radius="xl"
            size="xl"
            className="download-banner-button"
          >
            {/* <IconCloudDownload className="downloadIcon" /> */}
            <svg
              width="14"
              height="12"
              viewBox="0 0 14 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9.33319 8.33385L6.99985 6.00052M6.99985 6.00052L4.66652 8.33385M6.99985 6.00052V11.2505M11.894 9.72802C12.463 9.41784 12.9124 8.92703 13.1714 8.33305C13.4305 7.73907 13.4843 7.07574 13.3245 6.44776C13.1646 5.81977 12.8002 5.2629 12.2887 4.86503C11.7773 4.46716 11.1479 4.25095 10.4999 4.25052H9.76485C9.58829 3.56758 9.2592 2.93355 8.80232 2.3961C8.34545 1.85865 7.77268 1.43177 7.12708 1.14754C6.48148 0.863316 5.77984 0.729146 5.07492 0.755118C4.37 0.78109 3.68014 0.966528 3.05721 1.29749C2.43427 1.62845 1.89447 2.09633 1.47838 2.66594C1.0623 3.23555 0.780757 3.89208 0.654926 4.58617C0.529095 5.28025 0.562249 5.99383 0.751896 6.67325C0.941542 7.35268 1.28275 7.98027 1.74986 8.50885"
                stroke="#1570EF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Button>
        </Box>
        <input
          type="file"
          accept="image/*"
          id="coverDpInput"
          style={{ display: "none" }}
          onChange={(e) => handleCoverUpload(e)}
        />
        <Flex
          direction={{ base: "column", sm: "row" }}
          className="profile_user_information"
        >
          <Box className="profile-info">
            <Box
              className="avatar-container"
              onClick={() => {
                const profileDpInput =
                  document.getElementById("profileDpInput");
                if (profileDpInput) {
                  profileDpInput.click();
                }
              }}
            >
              <Image
                src={
                  profileUploadKey?.display_value
                    ? profileUploadKey?.display_value
                    : currentUser.dp
                }
                alt="Profile"
                className="profile-avatar"
                radius={100}
                w={100}
                h={100}
              />
              <Box
                variant="subtle"
                size="xl"
                className="download-profile-button"
                // onClick={() => {}}
              >
                {/* <IconCloudDownload className="downloadIcon" /> */}
                <svg
                  width="14"
                  height="12"
                  viewBox="0 0 14 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.33319 8.33385L6.99985 6.00052M6.99985 6.00052L4.66652 8.33385M6.99985 6.00052V11.2505M11.894 9.72802C12.463 9.41784 12.9124 8.92703 13.1714 8.33305C13.4305 7.73907 13.4843 7.07574 13.3245 6.44776C13.1646 5.81977 12.8002 5.2629 12.2887 4.86503C11.7773 4.46716 11.1479 4.25095 10.4999 4.25052H9.76485C9.58829 3.56758 9.2592 2.93355 8.80232 2.3961C8.34545 1.85865 7.77268 1.43177 7.12708 1.14754C6.48148 0.863316 5.77984 0.729146 5.07492 0.755118C4.37 0.78109 3.68014 0.966528 3.05721 1.29749C2.43427 1.62845 1.89447 2.09633 1.47838 2.66594C1.0623 3.23555 0.780757 3.89208 0.654926 4.58617C0.529095 5.28025 0.562249 5.99383 0.751896 6.67325C0.941542 7.35268 1.28275 7.98027 1.74986 8.50885"
                    stroke="#1570EF"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </Box>
              <input
                type="file"
                accept="image/*"
                id="profileDpInput"
                style={{ display: "none" }}
                onChange={(e) => handleProfileUpload(e)}
              />
            </Box>

            <Box className="profile-details">
              <Text size="16px" pb={8} fw={600}>
                {currentUser.name}
              </Text>
              <Text
                size="12px"
                bg={"#F2F4F7"}
                style={{ borderRadius: "16px", width: "fit-content" }}
                py={2}
                px={6}
                fw={500}
                c={"#344054"}
              >
                @{currentUser.user_name}
              </Text>
            </Box>
          </Box>
          <Flex gap={8} my={"xs"} align={"end"}>
            {/* <Button
              className="skip_btn"
              // leftIcon={<FiShare />}
              radius={8}
              h={36}
              w={{ base: "100%", sm: 114 }}
              px={16}
              py={8}
            >Share</Button> */}
            <Button
              className=""
              // leftIcon={<FiEdit />}
              variant="filled"
              radius={8}
              h={36}
              px={16}
              w={{ base: "100%", sm: 114 }}
              py={8}
              bg={"#1570EF"}
              onClick={() => {
                navigate(`/${currentUser.user_name}`);
              }}
            >
              View profile
            </Button>
          </Flex>
        </Flex>
      </Box>

      <Flex mt={0} px={20} justify={"space-between"} align={"center"}>
        <Box>
          <Box
            style={{
              position: "relative",
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
            onMouseEnter={() => setShowPopup(true)}
            onMouseLeave={() => setShowPopup(false)}
          >
            <Text
              size="sm"
              color="#344054"
              fw={500}
              className="verification-text"
            >
              Verification Status
            </Text>

            <IconInfoCircle color="#667085" />
            {showPopup && (
              <Box className="verify-popup-container">
                {currentUser.verified_status === "verified" ? (
                  <>
                    <Text className="verify-popup-heading">Verified</Text>
                    <Text className="verify-popup-text">
                      Congratulations! Your account has been successfully
                      verified. Enjoy full access to all features, increased
                      visibility, and enhanced opportunities on the platform.
                    </Text>
                  </>
                ) : (
                  <>
                    <Text className="verify-popup-heading">Not Verified</Text>
                    <Text className="verify-popup-text">
                      Your account is not verified yet. Please complete the
                      verification process to unlock full features and
                      visibility.
                    </Text>
                  </>
                )}
                <svg
                  width="28"
                  height="9"
                  className="Svg_bottom"
                  viewBox="0 0 28 9"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.0711 0.485289C26.962 0.485289 27.4081 1.56243 26.7782 2.1924L20.7071 8.26347C20.3166 8.654 19.6834 8.654 19.2929 8.26347L13.2218 2.1924C12.5919 1.56243 13.038 0.485289 13.9289 0.485289L26.0711 0.485289Z"
                    fill="white"
                  />
                </svg>
              </Box>
            )}
          </Box>
          <Flex
            justify={"space-between"}
            // align={'center'}
          >
            <Box>
              <Badge
                color="red"
                variant="light"
                // size="lg"

                leftSection={
                  <Box
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: "red",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: 11,
                      padding: "1px",
                      fontWeight: "bold",
                    }}
                  >
                    ✖
                  </Box>
                }
                // className="radius_10"
                radius={6}
                style={{
                  height: "32px",
                  textTransform: "capitalize",
                  fontSize: "14px",
                  fontWeight: 400,
                }}
              >
                Not verified
              </Badge>
            </Box>
            {/* Right Side: Get Verification Button */}
          </Flex>
        </Box>
        <Badge
          color="white"
          // variant="light"
          // size="lg"
          // styles={{border:'1px solid'}}
          leftSection={
            <Box>
              <IconRosetteDiscountCheckFilled style={{ color: "#1570EF" }} />
            </Box>
          }
          // className="radius_10"
          radius={6}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "36px",
            color: "black",
            textTransform: "capitalize",
            fontSize: "14px",
            fontWeight: 400,
            border: "1px solid #D0D5DD",
          }}
        >
          Get verification
        </Badge>
      </Flex>

      <Box className="form-container">
        <form onSubmit={formik.handleSubmit}>
          {/* First Name and Last Name */}
          <Box className="form-row">
            <Box w={"100%"}>
              <TextInput
                label="First Name*"
                placeholder="First Name"
                {...formik.getFieldProps("first_name")}
                error={
                  formik.touched.first_name && formik.errors.first_name
                    ? (formik.errors.first_name as string)
                    : null
                }
                radius={"8px"}
              />
            </Box>
            <Box w={"100%"}>
              <TextInput
                radius={"8px"}
                label="Last Name*"
                placeholder="Last Name"
                {...formik.getFieldProps("last_name")}
                error={
                  formik.touched.last_name && formik.errors.last_name
                    ? (formik.errors.last_name as string)
                    : null
                }
              />
            </Box>
          </Box>

          {/* User_name */}
          <Box className="form-column">
            <TextInput
              radius={"8px"}
              label="Username*"
              placeholder="@user_name"
              {...formik.getFieldProps("user_name")}
              error={
                formik.touched.user_name && formik.errors.user_name
                  ? (formik.errors.user_name as string)
                  : null
              }
            />
          </Box>
          <Divider color="#F2F4F7" />

          {/* Email and Phone Number */}
          <Box className="form-row-email">
            <Box w={"100%"}>
              <TextInput
                radius={"8px"}
                label="Email*"
                placeholder="Email"
                styles={{
                  input: {
                    height: "40px",
                  },
                }}
                leftSection={<IconMail width={18} />}
                {...formik.getFieldProps("email")}
                error={
                  formik.touched.email && formik.errors.email
                    ? (formik.errors.email as string)
                    : null
                }
              />
            </Box>
            <Box w={"100%"}>
              <InputLabel mb={5}>Phone Number</InputLabel>
              {/* <Flex>
                <Select
                  w={80}
                  placeholder="Us"
                  style={{
                    border: "1px solid lightgray",
                    borderRight: "1px solid white",
                    position: "relative",
                    left: "3px",
                    borderRadius: "5px 0px 0px 5px",
                    height: "40px",
                  }}
                  rightSection={<IconChevronDown width={16} />}
                  data={["PKR", "AUS", "UK", "AFG"]}
                />
                <TextInput
                  w={"100%"}
                  styles={{
                    input: {
                      borderLeft: "1px solid white",
                      borderRadius: "0px 5px 5px 0px",
                      height: "40px",
                    },
                  }}
                  placeholder="Phone number"
                  className="inputFieldHalf"
                  {...formik.getFieldProps("phone")}
                  error={
                    formik.touched.phone && formik.errors.phone
                      ? (formik.errors.phone as string)
                      : null
                  }
                />
              </Flex> */}
              <Flex className="">
                {/* <Select
                  placeholder="US"
                  w={"100px"}
                  className=" phone_number_inputtt3 "
                  rightSection={<IconChevronDown width={18} />}
                  style={{ border: "none" }}
                  data={countries.map((country: any) => ({
                    value: country.code,
                    label: country.code,
                  }))}
                  radius={"8px"}
                  name="country"
                  onChange={(value) => formik.setFieldValue("country", value)}
                  // onChange={handleChange}
                  // onChange={(value) => setFieldValue("country", value.country)}
                />
                <TextInput
                  w={"100%"}
                  type="text"
                  className="nullborder phone_number_inputtt2"
                  placeholder="+1 (555) 000-0000"
                  {...formik.getFieldProps("phone")}
                  radius={"8px"}
                /> */}
                <PhoneInput
                  placeholder="Enter phone number"
                  defaultCountry="us"
                  className="phone_number_inputtt2"
                  style={{ width: "100%" }}
                  value={formik.values.phone} // Bind the value to formik's phone field
                  onChange={(value) => formik.setFieldValue("phone", value)} 
                />
              </Flex>
              {formik.touched.phone && formik.errors.phone && (
                <Text color="red" size="sm" mt={4}>
                  {formik.errors.phone as string}
                </Text>
              )}
            </Box>
          </Box>

          {/* Date of Birth */}
          <Box className="form-column">
            <TextInput
              label="Date of birth*"
              placeholder="YYYY-MM-DD"
              type="date"
              radius={"8px"}
              max={new Date().toISOString().split("T")[0]}
              leftSection={<IconCalendar width={18} />}
              {...formik.getFieldProps("dob")}
              error={
                formik.touched.dob && formik.errors.dob
                  ? (formik.errors.dob as string)
                  : null
              }
            />
          </Box>
          <Divider color="#F2F4F7" />

          {/* Bio */}
          <Box className="form-column-with-padding-top2">
            <Textarea
              radius={"8px"}
              label="Bio"
              placeholder="Tell us about yourself"
              minRows={4}
              maxRows={10}
              autosize
              maxLength={275}
              {...formik.getFieldProps("bio")}
              error={
                formik.touched.bio && formik.errors.bio
                  ? (formik.errors.bio as string)
                  : null
              }
            />
            <Text size="sm" color="dimmed">
              {275 - formik.values.bio.length} characters left
            </Text>
          </Box>

          {/* Buttons */}
          <Box className="buttonContainer">
            <Button
              type="button"
              className="skip_btn"
              radius={"8px"}
              onClick={() => {
                setSelectedOption("");
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              bg={"#1570EF"}
              disabled={loaderbtn}
              rightSection={loaderbtn && <Loader size={"xs"} c={""} />}
              radius={"8px"}
            >
              Save changes
            </Button>
          </Box>
        </form>
      </Box>
      <Notifications position="top-center"></Notifications>
    </Box>
  );
});

export default ProfileInformation;
