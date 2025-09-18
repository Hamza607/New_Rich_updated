import CommonModal from '../../../../../components/Modals/CommonModal';
import { Badge, Box, Button, Flex, Image, Text, Title } from '@mantine/core'
import { IconX } from '@tabler/icons-react'
import Verify from "../../../../../assets/yraccount-Images/Verification.png";
import EligibilityCheckModal from './EligibilityCheckModal';
import { useDisclosure } from '@mantine/hooks';

export default function GetVeryFicationModal({ opened, close }: any) {
    const [openedNext, { open: openNext, close: closeNext }] = useDisclosure(false)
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
                            Get Verification
                        </Title>
                        <Text fw={400} color="#475467">
                            Welcome to our Creator Verification Process!

                        </Text>

                        <Box

                            my={"sm"}
                            style={{ borderRadius: "10px" }}
                        >
                            <Text fw={400} color="#475467">
                                Unlock exclusive features and benefits by completing this quick verification.
                            </Text>
                        </Box>
                        <Flex gap={4} direction={{ base: "column", md: "row" }}>
                            <Button
                                fullWidth
                                h={"45px"}
                                size="md"
                                className="skip_btn"
                                my={{ base: "5px", md: "md" }}
                                // onClick={modalClose}
                                onClick={close}
                            >
                                Cancel
                            </Button>
                            <Button
                                fullWidth
                                h={"45px"}
                                size="md"
                                my={{ base: "5px", md: "md" }}
                                bg={"#1570EF"}
                                onClick={() => {
                                    close();
                                    openNext()
                                }}
                            >
                                Next
                            </Button>
                        </Flex>
                    </Box>
                </Box>

            </CommonModal>

            <EligibilityCheckModal opened={openedNext} close={closeNext} />

        </>

    )
}
