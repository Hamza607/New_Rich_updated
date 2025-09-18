import { Flex, Skeleton, Table } from "@mantine/core";

export default function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, index) => (
        <Table.Tr key={index}>
          {/* No. */}
          <Table.Td>
            <Flex align="center" gap={4}>
              <Skeleton height={14} width={14} radius="xl" />
              <Skeleton height={14} width={20} />
            </Flex>
          </Table.Td>

          {/* Product */}
          <Table.Td>
            <Flex align="center" gap={8}>
              <Skeleton width={64} height={40} radius="sm" />
              <Skeleton width={100} height={14} />
            </Flex>
          </Table.Td>

          {/* Enrolled */}
          <Table.Td className="mbl_screen">
            <Flex align="center" gap={8}>
              <Skeleton width={40} height={14} />
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} width={24} height={24} circle />
              ))}
            </Flex>
          </Table.Td>

          {/* Sales */}
          <Table.Td className="mbl_screen">
            <Flex align="center" gap={8}>
              <Skeleton width={30} height={14} />
              <Skeleton width={40} height={20} />
            </Flex>
          </Table.Td>

          {/* Purchase Type */}
          <Table.Td>
            <Flex justify="space-between" align="center">
              <Skeleton height={32} width={80} radius="md" />
              <Skeleton height={32} width={32} radius="md" />
            </Flex>
          </Table.Td>
        </Table.Tr>
      ))}
    </>
  );
}
