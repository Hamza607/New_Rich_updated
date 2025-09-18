import { Flex, Skeleton, Box } from "@mantine/core";

export default function CardsSkeleton() {
  return (
    <Flex wrap="wrap" gap={12} w="100%">
      {Array.from({ length: 3 }).map((_, index) => (
        <Box
          key={index}
          style={{
            width: 300,
            padding: 16,
            border: "1px solid #eaeaea",
            borderRadius: 8,
          }}
        >
          <Skeleton height={160} radius="md" mb="sm" />
          <Skeleton height={20} radius="sm" mb={6} />
          <Skeleton height={16} width="80%" radius="sm" mb={4} />
          <Skeleton height={14} width="60%" radius="sm" />
        </Box>
      ))}
    </Flex>
  );
}
