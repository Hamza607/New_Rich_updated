import { Box, Button, Flex, Image } from "@mantine/core";
import classes from '../SplashPage.module.css';
import nrLogo from '../../../assets/images/logo-white-full.svg';
import * as amplitude from '@amplitude/analytics-browser';

interface HeaderProps {
    buttonText: string,
    openModal: () => void
}

const PageHeader = ({buttonText, openModal}: HeaderProps) => {
    return (
        <>
            <Flex
                justify="space-between"
                align="center"
                mb={10}
                p={20}
                className={classes.header}
            >
                <Box className={classes.logo}>
                    <Image src={nrLogo} className={classes.logoImg} />
                </Box>
                <Flex justify="flex-end" align="center" gap={10} className={classes.headerButtons}>
                <Button variant="filled" onClick={openModal}>{buttonText}</Button>
                <Button variant="default" component="a" href="https://vip.newrich.com/login" onClick={() => amplitude.track('Click - Already have an account?')}>Existing Users Login Here</Button>
                </Flex>
            </Flex>
        </>
    )
}

export default PageHeader;