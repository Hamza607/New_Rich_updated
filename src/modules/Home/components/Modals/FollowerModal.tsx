
import { Modal, Avatar, Button, TextInput, ScrollArea, Group, Text } from '@mantine/core';

const FollowerModal = ({ opened, onClose }: { opened: boolean; onClose: () => void }) => {
  const followers = Array(10).fill({
    name: 'Adam Mccall',
    avatar: 'https://via.placeholder.com/40', // Replace with actual image URLs
    isFollowing: true,
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="@maria_joyce"
      centered
      size="sm"
    //   overlayBlur={3}
    >
      <Text ta="center" size="sm" mt="xs">
        35 Followers &nbsp;&middot;&nbsp; 62 Followingggg
      </Text>
      <TextInput
        placeholder="Search"
        size="sm"
        mt="md"
      />
      <ScrollArea style={{ maxHeight: 400 }} mt="md"
       styles={{
        viewport: {
          scrollbarWidth: 'none', // For Firefox
          '&::-webkit-scrollbar': {
            display: 'none', // For Chrome, Safari, and Edge
          },
        },
      }}>
        {followers.map((follower, index) => (
          <Group key={index}  mt="xs" align="center">
            <Avatar src={follower.avatar} radius="xl" />
            <Text fw={500}>{follower.name}</Text>
            <Button
              size="xs"
              variant={follower.isFollowing ? 'light' : 'filled'}
              color="blue"
              ml="auto"
            >
              {follower.isFollowing ? 'Following' : 'Follow'}
            </Button>
          </Group>
        ))}
      </ScrollArea>
    </Modal>
  );
};

export default FollowerModal;
