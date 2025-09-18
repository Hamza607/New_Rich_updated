// import { Anchor, Box, Container, Image } from "@mantine/core";
// import classes from '../SplashPage.module.css'
// import { PageHeader, HeadlineText, TextWithAnchor, OptinForm } from "../components";
// import { useDisclosure } from "@mantine/hooks";
// import CommonModal from "../../../components/Modals/CommonModal";
// import EarlyAccessForm from "../components/EarlyAccessForm";
// import { splashScreenService } from "../../../services/SplashPageService";
// import globeLg from '../../../assets/images/globe-lg.png';
// import globeSm from '../../../assets/images/globe-sm.png';
// import accessModalIcon from '../../../assets/images/icon-access-modal.png'
import { useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

const SplashPageContainer = () => {
    // const [opened, { open, close }] = useDisclosure(false);
    const { currentUser, loading } = useAuth();

    // const checkSession = async () => {

    //     try {
    //         const response = await splashScreenService.checkUserSession();
    //         if(response.response === 'success') {
    //             window.location.href = 'https://newrich.com/home/';
    //             return response
    //         }
    //     } catch (error) {
    //         console.error("Something went wrong:", error);
    //     }
    // }

    useEffect(() => {
        console.log('splash page container')
        if (!loading && !currentUser) {
            console.log('redirect---')
            window.location.href = 'https://newrich.com/home/';
          }
    },[currentUser, loading]);


    return null
    // return (
    //     <Container p={0} fluid className={classes.mainWrapper}>
    //         <Container fluid className={classes.contentContainer}>
    //             <Container size='lg'  >

    //                 <PageHeader buttonText="Early Contributor Access" openModal={open} />

    //                 <HeadlineText primaryText="Pre Launch happening now."
    //                     secondaryText={<TextWithAnchor content={
    //                         <>
    //                             The greatest opportunity of a generation is being born.{" "}
    //                             <Anchor className={classes.link} href="https://newrich.com" target="_blank">
    //                                 Newrich.com
    //                             </Anchor>{" "}
    //                             is launching on May 21, 2025.
    //                         </>
    //                     } />} />

    //                 <OptinForm title="You’re invited to be a part of our new world." text="Register now for launch updates and exclusive early access."
    //                     buttonLabel="Register Now" />

    //             </Container>
    //         </Container>

    //         <CommonModal opened={opened} close={close} withCloseButton={true} title={<Image src={accessModalIcon} />}>
    //             <h5 className={classes.modalTitle}>
    //                 Enter Password for Early Access
    //             </h5>
    //             <p className={classes.modalText}>To unlock full access to NewRich, please enter your password below.</p>

    //             <EarlyAccessForm />
    //         </CommonModal>

    //         <Box className={classes.globeSM}>
    //             <Image src={globeSm} />
    //         </Box>

    //         <Box className={classes.globeLG}>
    //             <Image src={globeLg} />
    //         </Box>
    //     </Container>
    // )
}

export default SplashPageContainer;