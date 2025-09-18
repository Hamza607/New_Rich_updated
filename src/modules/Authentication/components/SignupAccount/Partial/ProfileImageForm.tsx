// import { Box, Button, Flex, Text } from "@mantine/core";
// import UploadImage from "../../../../../components/UploadImage/UploadImage";
// import { authService } from "../../../../../services/AuthService";
// import { useState } from "react";

// export default function ProfileImageForm({
//   active,
//   setActive,
//   imagePreview,
//   handleImageChange,
//   imagePreview2,
//   handleImageChange2,
//   userId,
//   selectedImage,
// }: any) {
//   const [error, setError] = useState<string | null>(null);
//   console.log("🚀 ~ error:", error)

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     let step = "FOURTH";
//     try {
//       const result = await authService.registerValidate({
//         step: step,
//         image: selectedImage,
//         user_id: userId,
//       });
//       console.log("step 2 successful", result);
//       // setSuccess(true);
//       setActive(active + 1);
//     } catch (error) {
//       setError("Profile pic is required");
//     }
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <Box w={"100%"}>
//           <UploadImage
//             width={261}
//             height={151}
//             id="profilePicture"
//             label=" Picture Picture"
//             imageState={imagePreview}
//             handleImageChange={handleImageChange}
//           />
//           <Text fz={14} color="red">{error}</Text>
//         </Box>
//         <Box w={"100%"}>
//           <UploadImage
//             width={{ base: "98%", sm: 406 }}
//             height={136}
//             id="backgroundPicture"
//             label="Background photo"
//             imageState={imagePreview2}
//             handleImageChange={handleImageChange2}
//           />
//         </Box>

//         <Flex mt={"32px"} direction={"row"} gap={12}>
//           <Button fullWidth className="skip_btn" h={48} radius={8}>
//             Skip
//           </Button>
//           <Button bg={"#1570EF"} h={48} type="submit" radius={8} fullWidth>
//             Next Step
//           </Button>
//         </Flex>
//       </form>
//     </>
//   );
// }

import { Box, Button, Flex, Loader, Text } from "@mantine/core";
import UploadImage from "../../../../../components/UploadImage/UploadImage";
import { authService } from "../../../../../services/AuthService";
import { useState } from "react";

export default function ProfileImageForm({
  active,
  setActive,
  imagePreview,
  handleImageChange,
  imagePreview2,
  handleImageChange2,
  userId,
  selectedImage,
  setSelectedImage2
}: any) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedImage) {
      setError("Profile picture is required");
      setLoading(false);
      return;
    }

    setError(null); // Clear previous errors
    let step = "FOURTH";
    try {
      setLoading(true);

      const result = await authService.registerValidate({
        step: step,
        image: selectedImage,
        cover_dp:setSelectedImage2,
        user_id: userId,
        invite_code_id: undefined,
        course_ref: undefined
      });
      setActive(active + 1);
      setLoading(false);
return result
    } catch (error) {
      setError("An error occurred during submission");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box w={"100%"}>
        <UploadImage
          width={261}
          height={151}
          id="profilePicture"
          label="Profile Picture"
          imageState={imagePreview}
          handleImageChange={handleImageChange}
        />
        {error && (
          <Text fz={14} color="red" mt={8}>
            {error}
          </Text>
        )}
      </Box>
      <Box w={"100%"} mt={16}>
        <UploadImage
          width={{ base: "98%", sm: 406 }}
          height={136}
          id="backgroundPicture"
          label="Background Photo"
          imageState={imagePreview2}
          handleImageChange={handleImageChange2}
        />
      </Box>
      <Flex direction={"row"} gap={12} mt={22}>
            {/* <Button
              fullWidth
              onClick={() => setActive(active - 1)}
              className="skip_btn"
              h={48}
            >
              Skip
            </Button> */}
            <Button bg={"#1570EF"} h={48} type="submit" fullWidth
             rightSection={loading && <Loader size="xs" color="white" />}>
              Continue
            </Button>
          </Flex>
      {/* <Flex mt={"32px"} direction={"row"} gap={12}>
        <Button fullWidth className="skip_btn" h={48} radius={8}>
          Skip
        </Button>
        <Button bg={"#1570EF"} h={48} type="submit" radius={8} fullWidth>
          Next Step
        </Button>
      </Flex> */}
    </form>
  );
}
