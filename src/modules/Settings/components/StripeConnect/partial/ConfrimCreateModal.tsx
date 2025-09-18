import CommonModal from '../../../../../components/Modals/CommonModal';
import { Badge, Box, Button, Flex, Text, Title } from '@mantine/core'
import { IconBuildingBank, IconX } from '@tabler/icons-react'
import { Notifications } from "@mantine/notifications";



export default function ConfrimCreateModal({ opened, close, handleShowAccountDetails, setShowStripeAccount }: any) {

    const handleShowAccountData = () => {
        setShowStripeAccount(false)
        handleShowAccountDetails(true);
        close();
    }

    return (
        <>
            <CommonModal opened={opened} close={close}>
                <Box className='main-modal-container'>
                    <Flex align={"center"} justify={"space-between"}>
                        <Badge color="#D1E9FF" variant="filled" w={32} h={32} className='veryfied-badge-style'>
                            <IconBuildingBank width={16} height={16} color='#1570EF' />
                        </Badge>
                        <IconX className="light_gray" cursor={"pointer"} onClick={close} />
                    </Flex>
                    <Box pt={"xs"}>
                        <Title order={3} mb={"xs"} fw={600}>
                            Bank Information Submitted Successfully
                        </Title>
                        <Text fw={400} color="#475467">
                            Your bank information has been securely submitted. We'll handle the rest. Sit back and relax!                        </Text>


                        <Flex gap={4} direction={{ base: "column", md: "row" }}>

                            <Button
                                fullWidth
                                h={"45px"}
                                size="md"
                                my={{ base: "5px", md: "md" }}
                                bg={"#1570EF"}
                                onClick={handleShowAccountData}
                            >
                                Done
                            </Button>
                        </Flex>
                        <Notifications position="top-center"></Notifications>
                    </Box>
                </Box>

            </CommonModal>

        </>

    )
}
