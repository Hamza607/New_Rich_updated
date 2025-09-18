import { Flex,  Select, Text } from "@mantine/core";
import TrainingResourcesCards from "./TrainingResourcesCards";
import CommonPagination from "../../../../components/CommonPagination/CommonPagination";
import { IconChevronDown } from "@tabler/icons-react";
import NoPosts from "../../../Profile/components/NoPosts/NoPosts";
import CardsSkeleton from "../../../../components/TableSkeleton/CardsSkeleton";

export default function TrainingResources({
  data,
  currentPage,
  loading,
  handleChange,
  filter,
  setFilter,
  DeleteEnrollment
}: any) {
  // const filteredData =
  //   filter === "All"
  //     ? data?.data
  //     : data?.data?.filter((item: any) => item.status === filter);
  return (
    <>
      <Flex justify={"space-between"} align={"center"} py={"xs"}>
        <Text fw={600} color="#98A2B3" size="sm">
          Courses
        </Text>
        <Text color="#175CD3" className="cursor_pointer" size="sm">
          <Select
            style={{ border: "1px solid lightgray" }}
            className="radius_5"
            placeholder="Category"
            rightSection={<IconChevronDown width={16} />}
            value={filter}
            onChange={(value) => setFilter(value!)}
            data={[
              { value: "all", label: "All" },
              { value: "Published", label: "Published" },
              { value: "Unpublished", label: "Unpublished" },
            ]}
          />
        </Text>
      </Flex>
      {loading ? (
       <CardsSkeleton />
      ) : data?.data?.length > 0 ? (
        <>
          <Flex wrap={"wrap"} gap={7} w={"100%"}>
            <TrainingResourcesCards
              data={data?.data}
              loading={loading}
              filter={filter}
              setFilter={setFilter}
              DeleteEnrollment={DeleteEnrollment}
            />
          </Flex>
          {/* <Flex justify={"center"} my={"xs"}>
        <Pagination
          total={10}
          nextIcon={IconArrowRight}
          previousIcon={IconArrowLeft}
        />
      </Flex> */}
          <CommonPagination
            totalPages={data.last_page}
            currentPage={currentPage}
            onPageChange={handleChange}
          />
        </>
      ) : (
        // <Flex justify="center" align="center" w={"100%"} h={200}>
        //   <Image src={stripeconnect} alt="not available" />
        // </Flex>
        <NoPosts title="Data not found" description="" buttonText="" />
      )}
    </>
  );
}
