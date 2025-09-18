import { ChangeEvent, useEffect, useState } from "react";
import { Box, Center, Flex, Image, Text } from "@mantine/core";
// import google from "../../../../assets/images/googleicon.png";
// import facebook from "../../../../assets/images/facebook.png";
// import instagram from "../../../../assets/images/instagram.png";
// import linkedin from "../../../../assets/images/linkedin.png";
// import apple from "../../../../assets/images/appleicon.png";
import StepperComponent from "../../../../components/Stepper/Stepper";
import CreateForm from "./Partial/CreateForm";
import UserForm from "./Partial/UserForm";
// import ContentForm from "./Partial/ContentForm";
import ProfileImageForm from "./Partial/ProfileImageForm";
import SelectFieldForm from "./Partial/SelectFieldForm";
import { useNavigate } from "react-router-dom";
import loginlogo from "../../../../assets/images/loginlogo.png";
import { IconArrowLeft, IconX } from "@tabler/icons-react";
import CountDownBanner from "../../../../components/CountDownBanner/CountDownBanner";
import { splashScreenService } from "../../../../services/SplashPageService";
// import { splashScreenService } from "../../../../services/SplashPageService";

interface UserFormData {
  username: any;
  dateOfBirth: Date | null;
  phoneNumber: any;
  country: string;
  bio: string;
  code: string;
}

export default function SignupAccount() {
  // const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedImage2, setSelectedImage2] = useState<File | null>(null);
  const [imagePreview2, setImagePreview2] = useState<string | null>(null);
  const [showBanner, setShowBanner] = useState<any>([]);
  const navigate = useNavigate();
  // const handleSelect = (cardType: string) => {
  //   setSelectedCard(cardType);
  // };

  // const isSelected = (cardType: string) => selectedCard === cardType;

  const [active, setActive] = useState(0);
  // const [value, setValue] = useState<Date | null>(null);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [userId, setUserId] = useState<any>("");
  const [params, setParams] = useState<any>({});

  const [userFormData, setUserFormData] = useState<UserFormData>({
    username: "",
    dateOfBirth: null,
    phoneNumber: "",
    country: "US",
    bio: "",
    code: "",
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const extractedParams = {
      courseRef: searchParams.get("course_ref"),
      email: searchParams.get("email"),
      firstName: searchParams.get("firstName"),
      lastName: searchParams.get("lastName"),
      phone: searchParams.get("phone"),
    };
    setParams(extractedParams);
    // handleBannerContent();
  }, []);

  useEffect(() => {
    if (params.phone) {
      setUserFormData((prev) => ({
        ...prev,
        phoneNumber: params.phone, // Update phoneNumber after params is set
      }));
    }
    handleBannerContent();
  }, [params]);
  const handleCardClick = (id: any) => {
    setSelectedCards((prevSelected: any) =>
      prevSelected.includes(id)
        ? prevSelected.filter((cardId: any) => cardId !== id)
        : [...prevSelected, id]
    );
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  // const handleSubmitImage = (event: FormEvent) => {
  //   event.preventDefault();
  //   if (selectedImage) {
  //     // Handle the image file submission (e.g., send it to a server)
  //     console.log("Image file submitted:", selectedImage);
  //   }
  // };
  const handleImageChange2 = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImage2(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview2(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file");
    }
  };

  // const handleSubmitImage2 = (event: FormEvent) => {
  //   event.preventDefault();
  //   if (selectedImage2) {
  //     // Handle the image file submission (e.g., send it to a server)
  //     console.log("Image file submitted:", selectedImage2);
  //   }
  // };

  const steps = ["", "", "", ""];

  const handleBannerContent = async () => {
    try {
      const response = await splashScreenService.getBannerData(
        "RegisterBanner"
      );
      setShowBanner(response.data);
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  // get api
  // https://crm.newrich.com/get_banner/course_ref

  const cleanHTML = (html: string | undefined) => {
    if (!html) return "banner content not available";

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;

    const textContent = tempDiv.textContent?.trim();

    return textContent
      ? textContent
      : "🚀 Exciting things are coming! Stay tuned for more updates.";
  };

  const getCountdownDate = (banner: any) => {
    if (!banner?.end_date) return null;

    const dateString = banner.start_time
      ? `${banner.end_date} ${banner.start_time}`
      : `${banner.end_date} 00:00:00`;

    const countdownDate = new Date(dateString).getTime();

    return isNaN(countdownDate) ? null : countdownDate;
  };
  return (
    <>
      {/* <Box component="div" className="form_maindiv"> */}
      {params.courseRef && (
        <CountDownBanner
          // date={new Date("2025-02-23 19:00:00").getTime()}
          date={getCountdownDate(showBanner) || new Date().getTime()}
          text={cleanHTML(showBanner?.banner_content)}
          bgColor={showBanner?.background_color || "#EFF8FF"}
          textColor={showBanner?.text_color || "#101828"}
        />
      )}
      <Box
        component="div"
        // className="form_maindiv2"
        style={{
          // maxWidth: "507px",
          // maxHeight: "780px",
          // margin: "0 auto",
          // padding: "2rem",
          // // textAlign: "center",
          // border: "1px solid #E4E7EB",
          // borderRadius: "12px",
          // boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          // width:'507px'
          maxWidth: "100%", // Adjusts dynamically to screen size
          // maxHeight: "780px",
          maxHeight: "780px",
          height: "80%",
          margin: "0 auto",
          padding: "2rem",
          // border: "1px solid red",
          borderRadius: "12px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          width: "fit-content",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
        // w={{ sm: "100%", md:'75%'  }}

        bg={"white"}
      >
        {/* <Title order={4} fw={600} fz={16} className="gray_color uppercase">
          Start now for free
        </Title>
        <Title className="welcome_auth2">Create an account</Title> */}

        {/* <StepperComponent
          steps={steps}
          currentStep={active}
          onStepChange={setActive}
        /> */}

        {/* <Title size="xs" fw={400} fz={14} my="xl" className="gray_color">
          Already a member?{" "}
          <Text
            span
            fw={500}
            color={"blue"}
            className="cursor_pointer"
            onClick={() => navigate("/")}
          >
            {" "}
            Log in
          </Text>
        </Title> */}
        {/* <Flex mb={15} mt={-12} style={{border:'1px solid red'}} w={'100%'} justify={'space-between'} align={'center'}>
        <Box><IconArrowLeft color="black"/></Box>
        <Box><IconX  color="black"/></Box>
      </Flex> */}

        <Flex mb={15} mt={-12} w={"100%"} justify={"space-between"}>
          {/* Back Button - Moves to Previous Step */}
          <Box
            onClick={() =>
              // setActive((prev) => Math.max(prev - 1, 0))
              {
                if (active > 0) {
                  setActive((prev) => prev - 1);
                }
              }
            }
            style={{ cursor: "pointer" }}
          >
            <IconArrowLeft color="black" />
          </Box>

          {/* Close Button - Navigates to '/signup' */}
          <Box onClick={() => navigate("/login")} style={{ cursor: "pointer" }}>
            <IconX color="black" />
          </Box>
        </Flex>

        <Center>
          <Image
            src={loginlogo}
            alt="Logo"
            height={48}
            width={48}
            style={{ margin: "0 auto" }}
          />
        </Center>
        <Box ta={"center"} my={12}>
          {/* <Box fw={500} fz={32} c={'black'}>
        Welcome To The <Text span fw={700} fz={32} c="black"> Good Life</Text>
      </Box> */}

          {active == 0 ? (
            <Text
              fz="sm"
              // mt="xs" mb="md"
              c={"black"}
            >
              <Box fw={500} fz={32} c={"black"}>
                Welcome To The{" "}
                <Text span fw={700} fz={32} c="black">
                  {" "}
                  Good Life
                </Text>
              </Box>
              {/* Don’t have an account yet?{" "} */}
              <Text fz={16}> Get started - it's free!</Text>
              {/* <Text
          span
          fw={600}
          color="#1570EF"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/register")}
          
        >
          Sign up now
        </Text> */}
            </Text>
          ) : active == 1 ? (
            <Text
              fz="sm"
              //  mt="xs" mb="md"
              c={"black"}
            >
              <Box
                fw={500}
                fz={32}
                c={"black"}
                // my={10}
              >
                Set up your account
              </Box>
              {/* Don’t have an account yet?{" "} */}
              <Text c={"#1D2939"} mt={"10px"}>
                Fill out your profile.
              </Text>
              {/* <Text
            span
            fw={600}
            color="#1570EF"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/register")}
            
          >
            Sign up now
          </Text> */}
            </Text>
          ) : active == 2 ? (
            <Text fz="sm" mt="xs" mb="md" c={"black"}>
              <Box fw={500} fz={32} c={"black"} my={14}>
                Set up your account
              </Box>
              {/* Don’t have an account yet?{" "} */}
              Upload your photos.
              {/* <Text
              span
              fw={600}
              color="#1570EF"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/register")}
              
            >
              Sign up now
            </Text> */}
            </Text>
          ) : active == 3 ? (
            <Text fz="sm" mt="xs" mb="md" c={"black"}>
              <Box fw={500} fz={32} c={"black"} my={10}>
                Set up your account
              </Box>
              {/* Don’t have an account yet?{" "} */}
              Choose your interests.
              {/* <Text
                span
                fw={600}
                color="#1570EF"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/register")}
                
              >
                Sign up now
              </Text> */}
            </Text>
          ) : (
            ""
          )}
        </Box>
        <Flex
          direction={"column"}
          gap={"6px"}
          className="Login_form"
          // mt={"lg"}
        >
          {active == 0 ? (
            <CreateForm
              active={active}
              setActive={setActive}
              setUserId={setUserId}
              params={params}
            />
          ) : active == 1 ? (
            <UserForm
              active={active}
              setActive={setActive}
              // value={value}
              // setValue={setValue}
              userId={userId}
              params={params}
              userFormData={userFormData}
              setUserFormData={setUserFormData}
            />
          ) : // )
          // : active == 2 ? (
          //   <ContentForm
          //     active={active}
          //     setActive={setActive}
          //     handleSelect={handleSelect}
          //     isSelected={isSelected}
          //     userId={userId}
          //   />
          active == 2 ? (
            <ProfileImageForm
              active={active}
              userId={userId}
              setActive={setActive}
              imagePreview={imagePreview}
              handleImageChange={handleImageChange}
              imagePreview2={imagePreview2}
              handleImageChange2={handleImageChange2}
              selectedImage={selectedImage}
              setSelectedImage2={selectedImage2}
            />
          ) : active == 3 ? (
            <SelectFieldForm
              active={active}
              setActive={setActive}
              userId={userId}
              handleCardClick={handleCardClick}
              selectedCards={selectedCards}
              params={params}
            />
          ) : null}
          {active < 1 ? (
            <Box>
              <Text className="login_width" my="6px">
                OR
              </Text>
              <Box
                fz="sm"
                // mt="md"
                style={{ cursor: "pointer", color: "#1570EF" }}
                onClick={() => navigate("/login")}
                ta={"center"}
                // justify={'center'}
                // gap={3}
              >
                {" "}
                Log in
              </Box>
            </Box>
          ) : (
            <StepperComponent
              steps={steps}
              currentStep={active}
              onStepChange={setActive}
            />
          )}
          {/* <Box className="Social_Icons">
            <Image
              className="cursor_pointer"
              src={google}
              alt="google icon"
              h={42}
              w={42}
            />
            <Image
              className="cursor_pointer"
              src={facebook}
              alt="facebook icon"
              h={42}
              w={42}
            />
            <Image
              className="cursor_pointer"
              src={instagram}
              alt="instagram icon"
              h={42}
              w={42}
            />
            <Image
              className="cursor_pointer"
              src={linkedin}
              alt="linkedin icon"
              h={42}
              w={42}
            />
            <Image
              className="cursor_pointer"
              src={apple}
              alt="apple icon"
              h={42}
              w={42}
            />
          </Box> */}
        </Flex>
      </Box>
    </>
  );
}
