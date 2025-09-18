import { Badge, Box, Button, Flex, Image, Text, Title } from '@mantine/core'
import { IconX } from '@tabler/icons-react'
import Verify from "../../../../../assets/yraccount-Images/Verification.png";
import CommonModal from '../../../../../components/Modals/CommonModal';

export default function VerificationSubmittedModal({ opened, close }: any) {
    return (
        <>
            <CommonModal opened={opened} close={close}>
                <Box className='main-modal-container'>
                    <Flex align={"center"} justify={"space-between"}>
                        <Badge color="#D1E9FF" variant="filled" className='veryfied-badge-style'>
                            <Image src={Verify} alt="block icon" width={24} height={24} />
                        </Badge>
                        <IconX className="light_gray" cursor={"pointer"} onClick={close} />
                    </Flex>
                    <Box pt={"xs"}>
                        <Title order={3} mb={"xs"} fw={600}>
                            Verification Submitted
                        </Title>
                        <Text fw={400} color="#475467">
                            Thank you for submitting your information. Your verification request has been received.

                        </Text>

                        <Box

                            my={"sm"}
                            style={{ borderRadius: "10px" }}
                        >
                            <Text fw={400} color="#475467">
                                Our team will now review the provided details. This may take some time.
                            </Text>
                            <Box
                                p={"md"}
                                bg={"#F9FAFB"}
                                my={"sm"}
                                style={{ borderRadius: "10px" }}
                            >
                                <Text color="gray" size="sm">
                                    You will receive a notification regarding the verification status shortly. Please check your messages for updates on the verification process.
                                </Text>
                            </Box>
                        </Box>
                        <Flex gap={4} direction={{ base: "column", md: "row" }}>

                            <Button
                                fullWidth
                                h={"45px"}
                                size="md"
                                my={{ base: "5px", md: "md" }}
                                bg={"#1570EF"}
                                onClick={() => {
                                    close();
                                }}
                            >
                                Done
                            </Button>
                        </Flex>
                    </Box>
                </Box>

            </CommonModal>


        </>

    )
}
