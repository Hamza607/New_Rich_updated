import { Box, Button, Flex, List, Text } from "@mantine/core";
import CommonModal from "./CommonModal";
import { IconX } from "@tabler/icons-react";
import audianceIcon from '../../assets/images/audiance-icon.svg';
import growNewtork from '../../assets/images/grow-network.svg';
import growIncome from '../../assets/images/grow-income.svg';
import { useNavigate } from "react-router-dom";

interface I_BecomeCreatorModal {
  opened: boolean;
  close: () => void;
}

const BecomeCreatorModal = ({opened, close}: I_BecomeCreatorModal) => {

      const navigate = useNavigate();
      
    return (
        <CommonModal opened={opened} close={close} size="lg" padding="0">
        <Box style={{padding: '24px', paddingBottom: 0}}>
        <IconX
            width={16}
            className="light_gray cursor_pointer"
            onClick={close}
            style={{position: 'absolute', right: '24px', top: '24px'}}
          />
          <Flex direction={'column'} justify={'center'} w={'100%'} gap={'sm'} mb={'20px'}>
            <Text c={'#101828'} size={'30px'} fw={700} ta="center">Why Become a Coach or Creator?</Text>
            <Text c={'#344054'} size={'20px'} ta="center">It’s all about growth.</Text>
            
          </Flex>
          
          <Flex direction={'column'} align={'flex-start'} h={'fit-content'}  mb={'30px'}>
            <Flex align={'center'} gap={'10px'} mb={'10px'}>
            <img src={audianceIcon} width={'40px'} height={'40px'} alt="" /> 
            <Text c={'#101828'} size="24px" fw={'600'}>Grow your audience.</Text>
            </Flex>
            <List ml={'15px'} spacing={'5px'}>
              <List.Item>A steady stream of new subscribers.</List.Item>
              <List.Item>Enhanced visibility for top performers.</List.Item>
              <List.Item>Faster audience growth than traditional social media. </List.Item>
            </List>
          </Flex>
          <Flex direction={'column'} align={'flex-start'} h={'fit-content'} mb={'30px'}>
            <Flex align={'center'} gap={'10px'} mb={'10px'}>
            <img src={growNewtork} width={'40px'} height={'40px'} alt="" /> 
            <Text c={'#101828'} size="24px" fw={'600'}>Grow your network.</Text>
            </Flex>
            <List ml={'15px'} spacing={'5px'}>
              <List.Item>Join a growing community of coaches, creators, and learners. </List.Item>
              <List.Item>Expand your network by connecting with ambitious creators just like you.</List.Item>
              <List.Item>Positively impact eager learners looking to improve their lives. </List.Item>
            </List>
          </Flex>
          <Flex direction={'column'} align={'flex-start'} h={'fit-content'} mb={'30px'}>
            <Flex align={'center'} gap={'10px'} mb={'10px'}>
            <img src={growIncome} width={'40px'} height={'40px'} alt="" /> 
            <Text c={'#101828'} size="24px" fw={'600'}>Grow your income.</Text>
            </Flex>
            <List ml={'15px'} spacing={'5px'}>
              <List.Item>Unique monetization features tailored to your creator type.</List.Item>
              <List.Item>Flexible content-sharing options that let you earn from posting video courses, e-books, photos, and much more.</List.Item>
              <List.Item>Rewards for improving your skills (the better you perform, the more you earn).</List.Item>
            </List>
          </Flex>
          <Text>…and more to come! <Text fw={700} display={'inline'}>NewRich</Text> constantly adds new tools and features to improve your experience.</Text>
        </Box>
        <Box style={{padding: '24px'}}>
          <Button onClick={() => navigate('/become-creator')} w={'100%'} bg={'#1570EF'} style={{padding: '12px 20px'}}>Become a Creator</Button>
        </Box>
      </CommonModal>
    )
}

export default BecomeCreatorModal;