import { Anchor, Button, Checkbox, Flex, Group, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import classes from "../SplashPage.module.css";
import Countdown from "react-countdown";
import { splashScreenService } from "../../../services/SplashPageService";
import { useState } from "react";
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { PhoneNumberUtil } from 'google-libphonenumber';
import * as amplitude from '@amplitude/analytics-browser';
import { CommonNotification } from "../../../components/CommonNotifications/CommonNotification";
import success from "../../../assets/images/success.png";
import notsuccess from "../../../assets/images/incorrecticon.svg";

const phoneUtil = PhoneNumberUtil.getInstance();

interface OptinFormProps {
  title: string;
  text: string;
  buttonLabel: string;
}

const OptinForm = ({ title, text, buttonLabel }: OptinFormProps) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [phone, setPhone] = useState('');

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      emailUpdates: false,
      textUpdates: false,
    },

        validate: {
            first_name: (value) => {
                if (!value.trim()) return 'This field is required';
                return /^[A-Za-z]+$/.test(value) ? null : 'Only alphabets are allowed';
            },
            last_name: (value) => {
                if (!value.trim()) return 'This field is required';
                return /^[A-Za-z]+$/.test(value) ? null : 'Only alphabets are allowed';
            },
            email: (value) => {
                if (!value) return 'This field is required'; // Check if empty
                return /^\S+@\S+\.\S+$/.test(value) ? null : 'Invalid email'; // Validate format
            },
            phone: (value) => {
                if (!value) {
                    return "Phone number is required";
                }
                try {
                    const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
                    return phoneUtil.isValidNumber(parsedNumber)
                        ? null
                        : "Invalid phone number format";
                } catch (error) {
                    return "Invalid phone number format";
                }
            }
        },
    });


    // Handle form submission
    const handleFormSubmit = async (values: typeof form.values) => {
        setLoading(true);
        try {
            // Get current page URL
            const source_url = window.location.href;

            // Fetch IP address
            const ipResponse = await fetch("https://api64.ipify.org?format=json");
            const ipData = await ipResponse.json();
            const ip_address = ipData.ip;

            // Append additional params to values
            const formData = {
                ...values,
                source: "Newrich",
                source_url,
                ip_address
            };

            const response = await splashScreenService.submitForm(formData);
            // Clear form values
            form.reset();
            setPhone(''); // Clear phone input state
            form.setFieldValue('phone', '');
            // track event
            amplitude.track("Lead - Register now form submit", {
                first_name: values.first_name,
                last_name: values.last_name,
                email: values.email,
                phone: values.phone
            });
            // show notification
            CommonNotification({
                title: "Form Submitted.",
                message: "",
                color: "green",
                iconSrc: success,
              });
            return response;
        } catch (error) {
            CommonNotification({
                title: "Error Submitting form.",
                message: "",
                color: "red",
                iconSrc: notsuccess,
              });
            console.error("Something went wrong:", error);
        } finally {
            setLoading(false);
        }
      }

      const addZero = (n:any) => {
        return (n < 10 ? "0" : "") + n;
    }


  const renderCountDown = ({ days, hours, minutes, seconds }: any) => {
    return (
      <div className={classes.countDown}>
        <div id="days" className={classes.countDownItem}>
          <h1 className={classes.countDownItemValue}>{addZero(days)}</h1>
          <h4 className={classes.countDownItemText}>Days</h4>
        </div>
        <span className={classes.countDownSpan}>:</span>
        <div id="hours" className={classes.countDownItem}>
          <h1 className={classes.countDownItemValue}>{addZero(hours)}</h1>
          <h4 className={classes.countDownItemText}>Hours</h4>
        </div>
        <span className={classes.countDownSpan}>:</span>
        <div id="minutes" className={classes.countDownItem}>
          <h1 className={classes.countDownItemValue}>{addZero(minutes)}</h1>
          <h4 className={classes.countDownItemText}>Minutes</h4>
        </div>
        <span className={classes.countDownSpan}>:</span>
        <div id="seconds" className={classes.countDownItem}>
          <h1 className={classes.countDownItemValue}>{addZero(seconds)}</h1>
          <h4 className={classes.countDownItemText}>Seconds</h4>
        </div>
      </div>
    );
  };

  return (
    <>
            <Flex
                direction={'column'}
                mt={30}
            >
                <Title size='h3' className={classes.contentHeading}>{title}</Title>
                <Text className={classes.contentText}>{text}</Text>
            </Flex>

            <Flex className={classes.contentSection}>


                <Flex
                    flex={4}
                    mb={20}
                >
                    <form onSubmit={form.onSubmit(handleFormSubmit)} style={{ width: '100%' }}>
                        <Flex
                            direction={'column'}
                            gap={10}
                            mt={20}
                        >
                            <Flex
                                gap={10}
                                style={{ width: '100%' }}
                                className={classes.smCol}
                            >
                                <TextInput
                                    label="First name"
                                    placeholder="First name"
                                    key={form.key('first_name')}
                                    {...form.getInputProps('first_name')}
                                    styles={{ label: { color: 'white' } }}
                                />
                                <TextInput
                                    label="Last name"
                                    placeholder="Last name"
                                    key={form.key('last_name')}
                                    {...form.getInputProps('last_name')}
                                    styles={{ label: { color: 'white' } }}
                                />
                            </Flex>
                            <TextInput
                                label="Email"
                                placeholder="Enter your email address"
                                key={form.key('email')}
                                {...form.getInputProps('email')}
                                styles={{ label: { color: 'white' } }}
                            />
                            <label className={classes.inputLabel}>Phone number</label>
                            <PhoneInput
                                placeholder="Enter phone number"
                                defaultCountry="us"
                                value={phone} // Use state variable
                                onChange={(value) => {
                                    setPhone(value); // Update state
                                    form.setFieldValue("phone", value); // Update form state
                                }}
                                onBlur={() => form.validateField("phone")} // Trigger validation on blur
                            />
                            {form.errors.phone && (
                                <Text c="red" size="xs">
                                    {form.errors.phone}
                                </Text>
                            )}
                        </Flex>

                        <Checkbox
                            mt="sm"
                            c={'white'}
                            label="I would like to receive more information about the NewRich platform by email"
                            key={form.key('emailUpdates')}
                            {...form.getInputProps('emailUpdates', { type: 'checkbox' })}
                        />

                        <Checkbox
                            mt="sm"
                            c={'white'}
                            label="I would like to receive more information about the NewRich platform by text"
                            key={form.key('textUpdates')}
                            {...form.getInputProps('textUpdates', { type: 'checkbox' })}
                        />

                        <Group justify="flex-end" mt={30} mb={20} grow>
                            <Button type="submit" loading={loading}>{buttonLabel}</Button>
                        </Group>

                        <Flex direction={'column'} gap={5} mt={10} align={'center'}>
                            <Anchor href="https://start.newrich.com/invite" style={{ color: 'white' }} onClick={() => amplitude.track('Click - Received an invite code?')}>Received an invite code?</Anchor>
                            {/* <Anchor href="/login" style={{ color: 'white' }} onClick={() => amplitude.track('Click - Already have an account?')}>Already have an account? </Anchor> */}
                            {/* <Anchor href="https://vip.newrich.com/login" style={{ color: 'white' }} onClick={() => amplitude.track('Click - Already have an account?')}>Already have an account? </Anchor> */}
                            <Anchor href="https://mvp.newrich.com" style={{ color: 'white' }} onClick={() => amplitude.track('Click - Already have an account?')}>Browse The Newrich Catalogue For Free Here. </Anchor>
                        </Flex>
                    </form>

                    
                </Flex>

                <Flex
                    justify={'center'}
                    align={'end'}
                    w={'100%'}
                    flex={6}
                >
                    <Text className={classes.countDownText} pb={30}>
                        <Countdown
                            date={new Date("May 21, 2025 23:59:59").getTime()}
                            renderer={renderCountDown}
                        />
                    </Text>
                </Flex>
            </Flex>

        </>
  );
};

export default OptinForm;
