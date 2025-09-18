import {
  Box,
  Button,
  Flex,
  InputLabel,
  Loader,
  // NumberInput,
  // Select,
  Text,
  TextInput,
  Textarea,
} from "@mantine/core";
import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { IconCalendar } from "@tabler/icons-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { authService } from "../../../../../services/AuthService";
// import countryList from "country-list";
import success from "../../../../../assets/images/success.png";
import errorimg from "../../../../../assets/images/incorrecticon.svg";
import { CommonNotification } from "../../../../../components/CommonNotifications/CommonNotification";
import { PhoneInput } from "react-international-phone";
// interface Country {
//   code: string;
//   name: string;
// }
interface UserFormData {
  username: string;
  dateOfBirth: Date | null;
  phoneNumber: string;
  country: string;
  bio: string;
  code: string;
}
interface UserFormProps {
  active: number;
  setActive: (active: number) => void;
  userId: string;
  params: any;
  userFormData: UserFormData;
  setUserFormData: (data: UserFormData) => void;
}

const validationSchema = Yup.object({
  // username: Yup.string().required("Username is required"),
  username: Yup.string()
    .matches(
      /^[A-Za-z_]+[0-9]*$/,
      "Username must start with letters and end with numbers only"
    )
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username cannot exceed 20 characters")
    .required("Username is required"),

  // dateOfBirth: Yup.date().required("Date of birth is required").nullable(),

  dateOfBirth: Yup.date()
    .nullable()
    .required("Date of birth is required")
    .test("age-limit", "You must be at least 18 years old", function (value) {
      if (!value) return false; // Ensure date is selected
      const today = new Date();
      const minDate = new Date();
      minDate.setFullYear(today.getFullYear() - 15);
      return value <= minDate;
    })
    .test("valid-date", "Invalid date format", (value) => {
      return value instanceof Date && !isNaN(value.getTime());
    }),

  // phoneNumber: Yup.string()
  //   .matches(/^[0-9]{10,14}$/, "Phone number is invalid")
  //   .required("Phone number is required"),

  bio: Yup.string()
    .min(10, "Bio must be at least 10 characters long")
    .max(200, "Bio cannot exceed 200 characters")
    .required("Please enter a bio"),

  code: Yup.string()
    .matches(/^[A-Za-z0-9]{2,12}$/, "Invalid Invite code")
    .optional(),
});

export default function UserForm({
  active,
  setActive,
  userId,
  // value , params,
  userFormData,
  setUserFormData,
}: UserFormProps) {
  const [startDate, setStartDate] = useState<Date | null>(
    userFormData.dateOfBirth
  );
  // const [error, setError] = useState<string | null>(null);
  // console.log("error:", error);
  const [month, setMonth] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [year, setYear] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [inviteCodeId, setinviteCodeId] = useState<any>("");

  // const countries: Country[] = [
  //   { code: "US", name: "United States" },
  //   { code: "PK", name: "Pakistan" },
  //   // Add other countries as needed
  // ];

  // const countries = countryList.getData().map((country: any) => ({
  //   code: country.code,
  //   name: country.name,
  // }));

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setStartDate(date);
      setMonth(date.getMonth() + 1);
      setDay(date.getDate());
      setYear(date.getFullYear());
    }
  };

  const handleSubmitData = async (values: any) => {
    // return console.log("the step 222222222222222222  , ", values);

    try {
      setLoading(true);

      const result = await authService.registerValidate({
        step: "SECOND",
        username: values.username,
        year,
        month,
        day,
        bio: values.bio,
        phone: values.phoneNumber,
        user_id: userId,
        invite_code_id: inviteCodeId?.data?.id,
        course_ref: undefined,
      });
      setActive(active + 1);
      setLoading(false);
      return result;
    } catch {}
  };
  const verifyCode = async (inviteCode: any) => {
    if (!inviteCode) {
      return;
    }
    const payload = {
      code: inviteCode,
    };
    try {
      const response = await authService.inviteCode(payload);

      CommonNotification({
        title: "Successfully Verified",
        message: "Invite code verified",
        color: "green",
        iconSrc: success,
      });
      setinviteCodeId(response);
      return response;
    } catch (error) {
      console.error("something went wrong");
      CommonNotification({
        title: "Not Verified",
        message: "Invalid invite code",
        color: "red",
        iconSrc: errorimg,
      });
    }
  };
  return (
    <Formik
      enableReinitialize
      // initialValues={{
      //   username: "",
      //   dateOfBirth: null,
      //   phoneNumber: params.phone || "",
      //   country: "US",
      //   bio: "",
      //   code: "",
      // }}
      initialValues={userFormData}
      validationSchema={validationSchema}
      onSubmit={(values: UserFormData) => {
        handleSubmitData(values);
        setUserFormData(values);
      }}
    >
      {({ values, handleChange, setFieldValue, errors, touched }) => (
        <Form>
          <Flex direction={"column"} rowGap={"3px"}>
            <Box>
              <TextInput
                label="Username"
                name="username"
                value={values.username}
                onChange={handleChange}
                placeholder="Your Username"
                c="black"
                error={touched.username && errors.username}
              />
            </Box>

            <Box>
              <Flex direction="column">
                <InputLabel c="black">Date of Birth</InputLabel>
                <Box pos="relative">
                  <IconCalendar
                    width={18}
                    color="#667085"
                    style={{
                      position: "absolute",
                      top: "6px",
                      left: "7px",
                      zIndex: 999,
                    }}
                  />
                  <DatePicker
                    className="datepicker"
                    selected={startDate}
                    placeholderText="MM/DD/YYYY"
                    onChange={(date: Date | null) => {
                      handleDateChange(date);
                      setFieldValue("dateOfBirth", date);
                    }}
                    dateFormat="MM/dd/yyyy" // Enforce MM/DD/YYYY format
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                    maxDate={new Date()}
                    minDate={new Date(1900, 0, 1)}
                  />
                </Box>
              </Flex>
              {touched.dateOfBirth && errors.dateOfBirth && (
                <Text fz={12} color="red">
                  {errors.dateOfBirth}
                </Text>
              )}
            </Box>

            {/* <Box>
            <InputLabel c="black">Phone Number</InputLabel>
            <Flex>
              <Select
                placeholder="Country"
                w="100px"
                rightSection={<IconChevronDown width={18} />}
                data={countries.map((country) => ({
                  value: country.code,
                  label: country.code,
                }))}
                name="country"
                value={values.country}
                onChange={(value) => setFieldValue("country", value)}
              />
              <NumberInput
                w="100%"
                placeholder="+1 (555) 000-0000"
                hideControls
                name="phoneNumber"
                value={values.phoneNumber}
                onChange={(val) => setFieldValue("phoneNumber", val)}
              />
            </Flex>
            {touched.phoneNumber && errors.phoneNumber && (
              <Text color="red" size="sm">
                {errors.phoneNumber}
              </Text>
            )}
          </Box> */}
            {/* Phone Number field */}
            <Box
            // mb={"md"}
            >
              <InputLabel
                // mt={"sm"}
                c={"black"}
              >
                Phone Number
              </InputLabel>
              <Flex className="phone_number_inputtt">
                {/* <Select
                  placeholder="Country"
                  w={"100px"}
                  className="selectdata"
                  rightSection={<IconChevronDown width={18} />}
                  style={{ border: "none" }}
                  data={countries.map((country: any) => ({
                    value: country.code,
                    label: country.code,
                  }))}
                  name="country"
                  value={values.country}
                  // onChange={handleChange}
                  onChange={(value) => setFieldValue("country", value)}
                />
                <NumberInput
                  w={"100%"}
                  className="inputnumberData"
                  placeholder="+1 (555) 000-0000"
                  hideControls
                  name="phoneNumber"
                  value={values.phoneNumber}
                  onChange={(val) => setFieldValue("phoneNumber", val)}
                /> */}
                <PhoneInput
                  placeholder="Enter phone number"
                  defaultCountry="us"
                  className=""
                  style={{ width: "100%" }}
                  value={values.phoneNumber} // Bind the value to formik's phone field
                  onChange={(value) => setFieldValue("phoneNumber", value)}
                />
              </Flex>
              {touched.phoneNumber && errors.phoneNumber && (
                <div style={{ color: "red", fontSize: "12px" }}>
                  {errors.phoneNumber as string}
                </div>
              )}
            </Box>

            <Box>
              <Textarea
                label="Bio"
                placeholder="Enter your Bio"
                minRows={4}
                name="bio"
                c="black"
                value={values.bio}
                onChange={handleChange}
                error={touched.bio && errors.bio}
              />
            </Box>
            <Box>
              <TextInput
                label="Invite Code (Optional)"
                name="code"
                value={values.code}
                onChange={handleChange}
                placeholder="Enter your invite code (optional)"
                rightSection={
                  <Text
                    mr="68px"
                    c="blue"
                    pl={6}
                    bg={"white"}
                    fz={14}
                    className="cursor_pointer"
                    onClick={() => verifyCode(values.code)}
                    style={{ whiteSpace: "nowrap", zIndex: 10 }}
                  >
                    Apply code
                  </Text>
                }
                c="black"
                error={touched.code && errors.code}
              />
            </Box>

            <Flex mt={"5px"}>
              <Button
                bg="#1570EF"
                h={48}
                type="submit"
                fullWidth
                rightSection={loading && <Loader size="xs" color="white" />}
              >
                Continue
              </Button>
            </Flex>
          </Flex>
        </Form>
      )}
    </Formik>
  );
}
