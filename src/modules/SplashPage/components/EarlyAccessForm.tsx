import { Button, Flex, PasswordInput, Text } from "@mantine/core"
import { useForm } from "@mantine/form";
import { splashScreenService } from "../../../services/SplashPageService";
import { useState } from "react";
import * as amplitude from '@amplitude/analytics-browser';

const EarlyAccessForm = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [passwordError, setPasswordError] = useState<boolean>(false)

    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            password: '',
        },

        validate: {
            password: (value) => value === '' ? 'This field is required.' : null,
        },
    });

    const handleEarlyAccess = async (values: typeof form.values) => {
        setLoading(true);

        try {
            const response = await splashScreenService.getEarlyAccess(values);
            form.setValues({
                password: ''
            });
            // track event
            amplitude.track("Form Summit - Early Contributor Access");
            if (response.response === 'success') {
                setPasswordError(false)
                window.location.href = 'https://newrich.com/home';
                return response;
            } else {
                setPasswordError(true)
            }
        } catch (error) {
            console.error("Something went wrong:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <form onSubmit={form.onSubmit(handleEarlyAccess)}>
                <PasswordInput
                    withAsterisk
                    label="Password"
                    placeholder="Enter a password"
                    key={form.key('password')}
                    {...form.getInputProps('password')}
                />
                {passwordError && (
                    <Text c="red" size="xs">
                        Invalid Password! Please try again.
                    </Text>
                )}                

                <Flex justify="center" gap={10} mt={30}>
                    <Button type="button" fullWidth variant="default">Cancel</Button>
                    <Button type="submit" fullWidth loading={loading}>Submit</Button>
                </Flex>
            </form>
        </>
    )
}

export default EarlyAccessForm;