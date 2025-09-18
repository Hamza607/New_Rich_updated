import {
  Badge,
  Box,
  Button,
  Checkbox,
  Divider,
  Flex,
  Image,
  // Select,
  Switch,
  Text,
  TextInput,
} from "@mantine/core";
import enrollIcon from "../../../../assets/images/enrollmant-icon-lg.svg";
import onTimePayment from "../../../../assets/images/one-time-payment-lg.svg";
import infologo from "../../../../assets/images/info.png";
// import purchasecard from "../../../../assets/images/purchasecard.png";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";
// import moment, { Moment } from "moment";
import {
  IconArrowLeft,
  IconArrowRight,
  // IconChevronDown,
  // IconClock,
  IconPercentage,
} from "@tabler/icons-react";
// import { TimeInput } from "@mantine/dates";
import { useEffect, useState } from "react";
import { useDataContext } from "../../../../context/DataContext";
import { useAuth } from "../../../../context/AuthContext";

export default function CourseDataStep3({
  active,
  handlePrevStep,
  handleNextStep,
  data,
  createCourseData,
  setCreateCourseData,
}: any) {
  const [checkDiscount, setCheckDiscount] = useState<any>(true);
  const [discountPercentage, setDiscountPercentage] = useState(
    createCourseData.discount_percentage || 0
  );
  const { currentUser } = useAuth();

  const { plansData } = useDataContext();

  const filterdata = plansData?.filter(
    (item: any) => item?.plan === currentUser?.content_type
  );

  let max_price = filterdata[0]?.monthly_price || 0;
  const [purchasePrice, setPurchasePrice] = useState(
    createCourseData.price || 0
  );
  const [isSwitchOn, setIsSwitchOn] = useState(createCourseData.is_free === 1);
  const [expiryDate, setExpiryDate] = useState(
    createCourseData.expiry_date || ""
  );
  const [selectedPlans, setSelectedPlans] = useState({
    planBased: false,
    oneTime: false,
  });
  useEffect(() => {
    if (data) {
      setDiscountPercentage(createCourseData.discount_percentage || 0);
      setPurchasePrice(createCourseData.price || 0);
      // Parse expiry_date and convert it to "HH:mm" format
      if (createCourseData.expiry_date) {
        const expiryDate = new Date(createCourseData.expiry_date);
        const formattedTime = expiryDate; // Extract "HH:mm"
        setExpiryDate(formattedTime);
      } else {
        setExpiryDate(""); // Reset to empty if no expiry_date
      }
    }
  }, [data, createCourseData]);

  // Handle the exclusive selection between the two options
  const handleSelectPlan = (type: string) => {
    setCreateCourseData((prevData: any) => ({
      ...prevData,
      pricing_method: type,
    }));
  };

  useEffect(() => {
    if (isSwitchOn) {
      setCheckDiscount(false);
    }
  }, [isSwitchOn]);

  useEffect(() => {
    if (discountPercentage === 0 && !expiryDate) {
      setCheckDiscount(false);
    } else {
      setCheckDiscount(true);
    }
  }, [discountPercentage, expiryDate]);

  useEffect(() => {
    if (!checkDiscount) {
      setDiscountPercentage(0); // Clear discountPercentage
      setExpiryDate(null); // Clear expiryDate
      setCreateCourseData((prevData: any) => ({
        ...prevData,
        discount_percentage: 0, // Clear the discount_percentage field in createCourseData
        expiry_date: null, // Clear the expiry_date field in createCourseData
      }));
    }
  }, [checkDiscount]);

  const handleSwitchChange = () => {
    setIsSwitchOn((prev) => {
      const newValue = !prev;
      setCreateCourseData((prevData: any) => ({
        ...prevData,
        is_free: newValue ? 1 : 0,
      }));
      return newValue;
    });
  };

  const handleDiscountChange = (value: number) => {
    setDiscountPercentage(value);
    setCreateCourseData((prevData: any) => ({
      ...prevData,
      discount_percentage: value,
    }));
  };
  // const handlePurchasePrice = (value: number) => {
  //   setPurchasePrice(value);
  //   setCreateCourseData((prevData: any) => ({
  //     ...prevData,
  //     price: value,
  //   }));
  // };
  const handlePurchasePrice = (value: number) => {
    setPurchasePrice(value);
    setCreateCourseData((prevData: any) => ({
      ...prevData,
      price: value,
    }));
  };

  const handleExpiryDateChange = (date: moment.Moment | string | null) => {
    if (date && typeof date !== "string" && date.isValid()) {
      const selectedDate = date.toDate(); // Convert to JavaScript Date

      if (selectedDate < new Date()) {
        alert("The expiry date must be today or in the future.");
        return;
      }

      setExpiryDate(selectedDate);

      setCreateCourseData((prevData: any) => ({
        ...prevData,
        expiry_date: date.format("YYYY-MM-DD HH:mm:ss"), // Save in "YYYY-MM-DD HH:mm" format
      }));
    } else {
      // alert("Invalid date and time selected.");
      console.warn("error");
    }
  };

  const handleNextWithLog = () => {
    handleNextStep();
  };
  // const isAnyCheckboxSelected = isPlanBasedChecked || isOneTimeChecked;
  const handleCheckboxChange = (plan: "planBased" | "oneTime") => {
    setSelectedPlans((prev) => ({
      ...prev,
      [plan]: !prev[plan],
    }));
  };
  return (
    <>
      <Box p={"xs"} mt={"xs"}>
        <Text fw={600} size="18px">
          Content
        </Text>
        <Text color="#475467" size="14px" mt={8}>
          Customize the pricing methode for your course
        </Text>
        <Flex gap={10} direction={{ base: "column", sm: "row" }} my={"md"}>
          <Box
            w={{ base: "100%", sm: "377px" }}
            h={223}
            p={"md"}
            pos={"relative"}
            className="radius_5"
            style={{
              border: "1px solid lightgray",
              opacity: isSwitchOn ? 0.5 : 1,
              background:
                // createCourseData.pricing_method === "Plan-Based"
                selectedPlans.planBased ? "#408fea1d" : "white",
              pointerEvents: isSwitchOn ? "none" : "auto",
            }}
            onClick={() => {
              handleSelectPlan("Plan-Based");
              handleCheckboxChange("planBased");
            }}
          >
            <Flex justify={"space-between"} mb={"xs"}>
              <Checkbox
                variant="outline"
                size="16px"
                pos={"absolute"}
                // checked={isPlanBasedChecked}
                // checked={createCourseData.pricing_method === "Plan-Based"}
                checked={selectedPlans.planBased}
                onChange={() => handleCheckboxChange("planBased")}
                // onChange={(e) => setIsPlanBasedChecked(e.target.checked)}
              />
              <Flex justify={"center"} w={"100%"}>
                <Image
                  src={enrollIcon}
                  mt={"sm"}
                  left={"30px"}
                  alt="plan base image"
                />
              </Flex>
              <Badge
                bg={"#ECFDF3"}
                c={"#039855"}
                fw={400}
                pos={"absolute"}
                right={"15px"}
              >
                Most Popular
              </Badge>
            </Flex>
            <Text fz={20} fw={600} mt={24} mb={3}>
              Creator Subscription
            </Text>
            <Text c={"#475467"} size="14px" fw={400} className="line_height">
              Include this course in your monthly subscription users who
              subscribe to your profile will get access to this course.
            </Text>
          </Box>
          <Box
            w={{ base: "100%", sm: "377px" }}
            h={223}
            p={"md"}
            className="radius_5"
            style={{
              border: "1px solid lightgray",
              opacity: isSwitchOn ? 0.5 : 1,
              background:
                // createCourseData.pricing_method === "One-Time"
                selectedPlans.oneTime ? "#408fea1d" : "white",
              pointerEvents: isSwitchOn ? "none" : "auto",
            }}
            onClick={() => {
              handleSelectPlan("One-Time");
              handleCheckboxChange("oneTime");
            }}
          >
            <Flex justify={"space-between"} mb={"xs"}>
              <Checkbox
                variant="outline"
                size="16px"
                // checked={createCourseData.pricing_method === "One-Time"}
                checked={selectedPlans.oneTime}
                onChange={() => handleCheckboxChange("oneTime")}

                // checked={isOneTimeChecked}
                // onChange={(e) => setIsOneTimeChecked(e.target.checked)}
              />
              <Image
                src={onTimePayment}
                pos={"relative"}
                mt={"sm"}
                left={"30px"}
                alt="plan base image"
              />
              <Box w={80}> </Box>
              {/* <Badge bg={"#ECFDF3"} c={"#039855"} fw={400}>
                Most Popular
              </Badge> */}
            </Flex>
            <Text fz={20} fw={600} mt={24} mb={3}>
              One-time payment
            </Text>
            <Text c={"#475467"} size="14px" className="line_height">
              Allows users to unlock a single course for a one-time payment.
            </Text>
          </Box>
        </Flex>
        {selectedPlans.oneTime && (
          // <TextInput
          //   label={"Price"}
          //   placeholder="Percentage"
          //   w={"50%"}
          //   value={purchasePrice}
          //   onChange={(e) => handlePurchasePrice(parseInt(e.target.value) || 0)}
          // />
          <>
            <Text size="sm" fw={500} mb={4}>
              Price
            </Text>
            <TextInput
              placeholder="$ Enter your price"
              value={purchasePrice}
              // onChange={(e: any) =>
              //   handlePurchasePrice(parseInt(e.target.value) || 0)
              // }
              onChange={(e: any) => {
                let value = parseFloat(e.target.value);

                if (isNaN(value) || value < 0) {
                  value = 0; // Optional: Clamp to minimum
                }

                if (value > max_price) {
                  value = max_price;
                }

                handlePurchasePrice(value);
              }}
              w={332}
              min={0}
              max={max_price}
              step={0.01}
            />
            <Text size="xs" c="dimmed" mt={4}>
              Max price: <b>${max_price}</b>, based on your level
            </Text>
          </>
        )}
        {selectedPlans.planBased && (
          <>
            <Flex
              align={"center"}
              gap={6}
              bg={"#eceded7d"}
              px={2}
              py={4}
              mt={16}
              className="radius_5"
            >
              <Image src={infologo} w={30} h={30} alt="info icon" />
              <Text fz={14} c={"#6a6f77ff"} fw={500}>
                {" "}
                Subscription price depend on your level and the membdership plan
                you have.
              </Text>
            </Flex>
          </>
        )}
        <Box my={32}>
          <Text fw={600} size="18px" mb={"xs"}>
            {" "}
            Additional option
          </Text>
          <Flex align={"center"} gap={6}>
            <Switch
              size="sm"
              onLabel="ON"
              checked={checkDiscount}
              onChange={() => setCheckDiscount(!checkDiscount)}
              offLabel="OFF"
              disabled={isSwitchOn}
            />
            <Text fw={500} size="16px">
              Discount
            </Text>
          </Flex>
          {checkDiscount && (
            <Box p={"xs"} bg={"#F9FAFB"} mt={"xs"}>
              <Flex gap={4} direction={{ base: "column", sm: "row" }}>
                <TextInput
                  label={"Discount Percentage"}
                  placeholder="Percentage"
                  w={"50%"}
                  rightSection={<IconPercentage />}
                  value={discountPercentage}
                  onChange={(e) =>
                    handleDiscountChange(parseInt(e.target.value) || 0)
                  }
                />
                <Flex gap={4} direction={"column"} w={"50%"} pt={"6px"}>
                  {/* <TimeInput
                    w={"300px"}
                    leftSection={<IconClock width={18} />}
                    label="Expiration Date"
                    // value={
                    //   expiryDate ? expiryDate.toTimeString().slice(0, 5) : ""
                    // }
                    // onChange={handleExpiryDateChange}
                    // value={expiryDate}

                    // Use "HH:mm" format for the input
                    onChange={(e) => handleExpiryDateChange(e.target.value)}
                  /> */}
                  <Text size="14px" fw={500}>
                    {" "}
                    Expiry Date
                  </Text>
                  <Datetime
                    value={expiryDate ? expiryDate : null}
                    // value={expiryDate ? moment(expiryDate, "YYYY-MM-DD HH:mm:ss").toDate() : ""}
                    onChange={handleExpiryDateChange}
                    dateFormat="YYYY-MM-DD"
                    timeFormat="HH:mm A"
                    inputProps={{
                      placeholder: "Select date and time",
                      style: {
                        color: "black",
                        fontWeight: "normal",
                        height: "36px",
                        marginBottom: "2px",
                        width: "100%",
                        borderRadius: "4px",
                        border: "1px solid rgb(206 212 218)",
                        background: "#fff",
                        padding: "10px 14px",
                        boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
                      },
                    }}
                  />
                  {/* <Select
                    label="Hours"
                    placeholder="Hours"
                    rightSection={<IconChevronDown width={18} />}
                    data={["React", "Angular", "Vue", "Svelte"]}
                  /> */}
                </Flex>
              </Flex>
            </Box>
          )}
          <Flex gap={6} mt={"md"}>
            <Switch
              size="sm"
              onLabel="ON"
              offLabel="OFF"
              checked={isSwitchOn}
              onChange={handleSwitchChange}
            />
            <Box>
              <Text fw={500} size="16px">
                Free
              </Text>
              <Text size="14px" mt={4} c={"#667085"}>
                Allow access to your content free of charge
              </Text>
            </Box>
          </Flex>
        </Box>
        <Flex
          gap={10}
          direction={{ base: "column", sm: "row" }}
          justify={"end"}
          px={24}
          pt={16}
          pb={0}
          my={"xs"}
        >
          {active > 0 && (
            <Button
              leftSection={
                <IconArrowLeft
                  width={12}
                  height={12}
                  color={active === 1 ? "#D0D5DD" : "#344054"}
                />
              }
              onClick={handlePrevStep}
              className="skip_btn"
              style={{ border: "none" }}
              c={active === 1 ? "#D0D5DD" : "#344054"}
              h={44}
              radius={8}
              fz={16}
              disabled={active === 1}
            >
              Back
            </Button>
          )}
          {active < 4 && (
            <Button
              rightSection={<IconArrowRight width={12} height={12} />}
              onClick={handleNextWithLog}
              // disabled={!isPlanBasedChecked && !isOneTimeChecked}
              disabled={!createCourseData.pricing_method && !isSwitchOn}
              bg={"#1570EF"}
              h={44}
              radius={8}
              fz={16}
            >
              Next step
            </Button>
          )}
        </Flex>
      </Box>
      <Divider color="#F2F4F7" my={"xs"} />
    </>
  );
}
