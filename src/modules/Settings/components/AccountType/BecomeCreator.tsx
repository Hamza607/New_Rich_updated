import {
  BackgroundImage,
  Box,
  Button,
  Flex,
  Image,
  rem,
  Stepper,
  Text,
  Title,
} from "@mantine/core";
import {
  IconCheck,
  IconCircleCheck,
  IconLock,
  IconX,
} from "@tabler/icons-react";
import {
  // useEffect,
  useState,
} from "react";

import ok from "../../../../assets/images/ok.svg";
import backgorundstar from "../../../../assets/images/backstar.png";
// import success from "../../../../assets/images/success.png";
// import CourseData from '../../../CreateCourse/components/Partials/CourseData'
// import CourseDataStep2 from '../../../CreateCourse/components/Partials/CourseDataStep2'
// import CourseDataStep3 from '../../../CreateCourse/components/Partials/CourseDataStep3'
// import CourseDataStep4 from '../../../CreateCourse/components/Partials/CourseDataStep4'
import {
  // useLocation,
  useNavigate,
} from "react-router-dom";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import unlock from "../../../../assets/images/unlock.png";
// import CourseData from '../../../CreateCourse/components/Partials/CourseData'
import BasicInformations from "../../../Profile/components/BasicInformations";
import PaymentInformations from "../../../Profile/components/PaymentInformations";
import AboutYou from "../../../Profile/components/AboutYou";
import Samples from "../../../Profile/components/Samples";
import Agreements from "../../../Profile/components/Agreements";
// import { CommonNotification } from '../../../../components/CommonNotifications/CommonNotification'
import CommonModal from "../../../../components/Modals/CommonModal";
import { creatorServices } from "../../../../services/CreatorServices";
import { useAuth } from "../../../../context/AuthContext";
import moment from "moment";
import countries from 'world-countries';


export default function BecomeCreator() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [data, setData] = useState<any>();
  const [opened, { open: openpublish, close: close }] = useDisclosure(false);
  interface FormData {
    BasicInformations?: {
      first?: string;
      last?: string;
      street?: string;
      city?: string;
      zip?: string;
      country?: string;
      province?: string;
    };
    PaymentInformations?: any;
    AboutYou?: any;
    Samples?: any;
    Agreements?: any;
  }

  const [formData, setFormData] = useState<FormData>({});
  console.log("🚀 ~ BecomeCreator ~ formData:", formData)
  const currentUser = useAuth();
  console.log(setData);
  const countryOptions = countries.map((country) => ({
    value: country.cca2, // or country.cca3 for 3-letter codes
    label: country.name.common,
  }));

  // const handleFormDataUpdate = (values: any) => {
  //   console.log("Received from child:", values);
  //   setFormData(values); // Update state with form values
  // };
  // Callback function to update formData in the parent
  const handleFormDataUpdate = (step: string, values: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [step]: values, // Combine data from each step
    }));
  };

  const finalSubmit = async (formData: any) => {
    console.log("finalSubmit formData", formData?.AboutYou);
    
    const formattedExpiry = moment(
      formData.PaymentInformations.submissionData.paymentMethod.date
    ).format("MM/YYYY");

    const payload = {
      user_id: currentUser.currentUser.id,
      status: "Pending",
      first_name: formData.BasicInformations.first,
      last_name: formData.BasicInformations.last,
      street: formData.BasicInformations.street,
      city: formData.BasicInformations.city,
      postal_code: formData.BasicInformations.zip,
      country: formData.BasicInformations.country,
      state: formData.BasicInformations.province,
      payment_method:
        formData.PaymentInformations.submissionData.selectedPaymentMethod,
      bio: formData.AboutYou.bio,
      experience: formData.AboutYou.experience,
      tags: [
        ...(Array.isArray(formData.AboutYou.tags)
          ? formData.AboutYou.tags
          : [formData.AboutYou.tags]),
        ...(Array.isArray(formData.Samples.tags)
          ? formData.Samples.tags
          : [formData.Samples.tags]),
      ],
      content_category: formData.Samples.contentCategory,
      description: formData.Samples.description,
      url: formData.Samples.url,

      social_media: formData?.AboutYou?.socialLinks?.map((element: any) => ({
        link_title: element.mediaText,
        url: element.link,
      })),
      sample_url: formData?.Samples?.mediaItems?.map((element: any) => ({
        url: element.url,
      })),

      agreement: formData?.Agreements?.agreement,
      email: formData.PaymentInformations.submissionData.paymentMethod.email,
      phone_number:
        formData.PaymentInformations.submissionData.paymentMethod.phoneNumber,
      bank_name:
        formData.PaymentInformations.submissionData.paymentMethod.bankname,
      swift_bic:
        formData.PaymentInformations.submissionData.paymentMethod.swift,
      name_on_card:
        formData.PaymentInformations.submissionData.paymentMethod.cardname,
      card_number:
        formData.PaymentInformations.submissionData.paymentMethod.cardnumber,
      // card_expiry:formData.PaymentInformations.submissionData.paymentMethod.date,
      card_expiry: formattedExpiry,
      cvv: formData.PaymentInformations.submissionData.paymentMethod.cvv,
    };
      // return console.log("🚀 ~ finalSubmit ~ payload:",  payload)
    try {
      const response = await creatorServices.postBecomeCreator(payload);
      // setTopTrendsData(response.data);
      return response;
    } catch (error) {
      console.warn("something went wrong");
    }
  };
  // useEffect(() => {
  //   if (active === 5) {
  //     finalSubmit(formData);
  //   }
  // }, []);

  const isMobile = useMediaQuery("(max-width: 768px)");
  // const location = useLocation();
  // const data = location.state;

  const handleNextStep = () => {
    if (active < 5) {
      setActive(active + 1);
    }
  };

  const handlePrevStep = () => {
    if (active > 0) {
      setActive(active - 1);
    }
  };

  return (
    <div>
      <Box>
        <Flex align={"center"} justify={"space-between"}>
          <Title order={4} fz={20} fw={600} py={24}>
            {data?.courseId ? "Edit [Course Name]" : "Become a Creator"}
          </Title>
          {/* <IconMenu2 className="hamburger_Icon" onClick={open} /> */}
          <svg
            width="20"
            // onClick={open}
            className="hamburger_Icon"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 7H15M1 1H19M1 13H19"
              stroke="#475467"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Flex>

        <Box p={"xs"} mt={"md"} bg={"#FCFCFD"}>
          {!isMobile && (
            <Stepper
              active={active}
              onStepClick={setActive}
              className="steper_active"
              style={{
                "--step-width": `${
                  active == 0
                    ? "20%"
                    : active == 1
                    ? "40%"
                    : active == 3
                    ? "60%"
                    : active == 4
                    ? "80%"
                    : active == 5
                    ? "100%"
                    : ""
                }`,
              }}
              completedIcon={
                <IconCheck style={{ width: rem(18), height: rem(18) }} />
              }
            >
              <Stepper.Step
                icon={
                  active == 0 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="STEP 1"
                description={
                  <Text
                    c={active === 0 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 0 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Basic Informations
                  </Text>
                }
              />
              <Stepper.Step
                // icon={
                //   <IconLock
                //     color={active + 1 ? "#1570EF" : ""}
                //     style={{ width: rem(18), height: rem(18) }}
                //   />
                // }
                icon={
                  active == 1 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="STEP 2"
                description={
                  <Text
                    c={active === 1 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 1 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Payment Informations
                  </Text>
                }
              />
              <Stepper.Step
                // icon={
                //   <IconLock
                //     color={active + 1 ? "#1570EF" : ""}
                //     style={{ width: rem(18), height: rem(18) }}
                //   />
                // }
                icon={
                  active == 2 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="STEP 3"
                description={
                  <Text
                    c={active === 2 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 2 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    About You
                  </Text>
                }
              />
              <Stepper.Step
                // icon={
                //   <IconLock
                //     color={active + 1 ? "#1570EF" : ""}
                //     style={{ width: rem(18), height: rem(18) }}
                //   />
                // }
                icon={
                  active == 3 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="STEP 4"
                description={
                  <Text
                    c={active === 3 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 3 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Samples
                  </Text>
                }
              />
              {/* </Stepper> */}
              <Stepper.Step
                icon={
                  active == 4 ? (
                    <Image src={unlock} w={18} h={18} />
                  ) : (
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  )
                }
                label="STEP 5"
                description={
                  <Text
                    c={active === 4 ? "#1570EF" : "#344054"} // Blue for active, grey for inactive
                    fw={active === 4 ? 700 : 400} // Bold for active, normal for inactive
                  >
                    Agreements
                  </Text>
                }
              />
            </Stepper>
          )}
          {/* mobile stepper  */}
          {isMobile && (
            <Stepper
              active={active}
              onStepClick={setActive}
              className="steper_active"
              style={{
                "--step-width": `${"100%"}`,
                // "--step-width": `${"100%"}`,
              }}
              completedIcon={
                <IconCircleCheck style={{ width: rem(18), height: rem(18) }} />
              }
            >
              {active === 0 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="STEP 1"
                  description="Basic Information"
                />
              )}
              {active === 1 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="STEP 2"
                  description="Content"
                />
              )}
              {active === 3 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="STEP 3"
                  description="Pricing"
                />
              )}
              {active === 4 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="STEP 4"
                  description="Advanced settings"
                />
              )}
              {active === 5 && (
                <Stepper.Step
                  icon={
                    <IconLock
                      color={active + 1 ? "#1570EF" : ""}
                      style={{ width: rem(18), height: rem(18) }}
                    />
                  }
                  label="STEP 5"
                  description="Agreements"
                />
              )}
            </Stepper>
          )}
        </Box>
        <Box pt={24}>
          {active === 0 && (
            <BasicInformations
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              // handleFormDataUpdate={handleFormDataUpdate}
              handleFormDataUpdate={(values: any) =>
                handleFormDataUpdate("BasicInformations", values)
              }
              //   plans={plans}
              //   openDraft={openDraft}
              //   openpublish={openpublish}
              values={formData.BasicInformations || {}}
              // values={data}
            />
            // "hello"
          )}
          {active === 1 && (
            <PaymentInformations
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              // handleFormDataUpdate={handleFormDataUpdate}
              countrylist={countryOptions}
              handleFormDataUpdate={(values: any) =>
                handleFormDataUpdate("PaymentInformations", values)
              }
              //   plans={plans}
              //   openDraft={openDraft}
              //   openpublish={openpublish}
              values={formData.PaymentInformations || {}}
              // values={data}

            />
          )}
          {active === 2 && (
            <AboutYou
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              handleFormDataUpdate={(values: any) =>
                handleFormDataUpdate("AboutYou", values)
              }
              //   plans={plans}
              //   openDraft={openDraft}
              //   openpublish={openpublish}
              values={formData.AboutYou || {}}
              // values={data}
            />
          )}
          {active === 3 && (
            <Samples
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              handleFormDataUpdate={(values: any) =>
                handleFormDataUpdate("Samples", values)
              }
              //   plans={plans}
              //   openDraft={openDraft}
              //   openpublish={openpublish}
              values={formData.Samples || {}}
              // values={data}
            />
          )}
          {active === 4 && (
            <Agreements
              active={active}
              handlePrevStep={handlePrevStep}
              handleNextStep={handleNextStep}
              handleFormDataUpdate={(values: any) =>
                handleFormDataUpdate("Agreements", values)
              }
              finalSubmit={finalSubmit}
              formData={formData}
              //   plans={plans}
              //   openDraft={openDraft}
              openpublish={openpublish}
              values={formData.Agreements || {}}
              // values={data}
            />
          )}
        </Box>
      </Box>
      <CommonModal opened={opened} close={close} size="400px">
        <BackgroundImage src={backgorundstar} py={"xs"}>
          <Flex justify={"space-between"}>
            <Image src={ok} w={42} h={42} alt="ok logo" />
            <IconX
              width={20}
              color="#98A2B3"
              className="cursor_pointer"
              onClick={close}
            />
          </Flex>
        </BackgroundImage>
        <Box my={"xs"}>
          <Text fw={600} size="18px" py={8}>
            Your submission has been successfully received
          </Text>
          <Text size="14px" c={"#475467"} className="line_height">
            We appreciate your contribution! Our team will review your sample
            course promptly.
          </Text>
          <Text size="12px" c={"#475467"} className="line_height">
            You will receive updates on the evaluation result in the 'Messages'
            tab as soon as possible.
          </Text>
        </Box>
        <Button
          mt={32}
          onClick={() => {
            // CommonNotification({
            //   title: "Course created",
            //   message: "Success! Your course has been created and published.",
            //   iconSrc: success,
            //   color: "#039855",
            // });
            close();
            navigate("/settings/account-type");
          }}
          bg={"#1570EF"}
          py={10}
          px={18}
          radius={8}
          fullWidth
        >
          Done
        </Button>
      </CommonModal>
    </div>
  );
}
