import CommonModal from '../../../../../components/Modals/CommonModal';
import { Badge, Box, Button, Flex, Image, Text, TextInput, Title } from '@mantine/core'
import Verify from "../../../../../assets/yraccount-Images/Verification.png";
import { useForm } from '@mantine/form';
import DocumentUploadModal from './DocumentUploadModal';
import { useDisclosure } from '@mantine/hooks';

export default function EligibilityCheckModal({ opened, close }: any) {
    const [openedNextDoc, { open: openNextDoc, close: closeNextDoc }] = useDisclosure(false)
    const form = useForm({
        initialValues: {
            firstName: '',
            username: '',
            email: '',
            phone: '',
            dob: '',

        },
    });
    return (
        <>


            <CommonModal opened={opened} close={close}>
                <Box className=''>
                    <Flex align={"center"} gap={"xs"}>
                        <Badge color="#D1E9FF" variant="filled" className='veryfied-badge-style'>
                            <Image src={Verify} alt="block icon" width={24} height={24} />
                        </Badge>
                        <Text fw={500} color="#475467">
                            Get verification

                        </Text>
                    </Flex>
                    <Box pt={"xs"}>
                        <Title order={3} mb={"xs"} fw={600}>
                            Eligibility Check
                        </Title>
                        <Text fw={300} color="#475467">
                            Provide your basic details to determine eligibility.
                        </Text>

                        <Box

                            my={"sm"}
                            style={{ borderRadius: "10px" }}
                        >
                            <form>
                                <Box className="form-row-Eligility">
                                    <TextInput
                                        label="First Name"
                                        placeholder="First Name"
                                        required
                                        {...form.getInputProps('firstName')}
                                        className="inputFieldHalf-Eligility"
                                        variant="filled"
                                    />
                                    <TextInput
                                        label="Last Name"
                                        placeholder="Last Name"
                                        required
                                        {...form.getInputProps('lastName')}
                                        className="inputFieldHalf-Eligility"
                                        variant="filled"
                                    />
                                </Box>
                                <Box className="form-column-eligibility">
                                    <TextInput
                                        label="Username"
                                        placeholder="@username"
                                        required
                                        {...form.getInputProps('username')}
                                        // className="text-input"
                                        variant="filled"

                                    />
                                </Box>
                                <Box className="form-row-email">
                                    <TextInput
                                        label="Email"
                                        placeholder="Email"
                                        required
                                        {...form.getInputProps('email')}
                                        className="inputFieldHalf"
                                        variant="filled"
                                    />
                                    <TextInput
                                        label="Phone number"
                                        placeholder="Phone number"
                                        required
                                        {...form.getInputProps('phone')}
                                        className="inputFieldHalf"
                                        variant="filled"
                                    />
                                </Box>
                                <Box className="form-column-eligibility">
                                    <TextInput
                                        label="Date of birth"
                                        placeholder="YYYY-MM-DD"
                                        required
                                        {...form.getInputProps('dob')}
                                        // className="text-input"
                                        variant="filled"
                                    />
                                </Box>


                            </form>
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
                                    openNextDoc()
                                }}
                            >
                                Next
                            </Button>
                        </Flex>

                    </Box>
                </Box>

            </CommonModal>

            <DocumentUploadModal opened={openedNextDoc} close={closeNextDoc} />
        </>
    )
}
