import { Button, Flex,  Input } from "@mantine/core";
export default function SearchFields({
  cancel,
  placeholder,
  value,
  onchange,
  setSearchFieldData,
}: any) {
  return (
    <>
      <Flex gap={4} align={"center"} my={"5px"}>
        <Input
          leftSection={
            <svg
              width="16"
              height="16"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 19L14.65 14.65M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z"
                stroke="#667085"
                stroke-width="1.66667"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          }
          w={"100%"}
          type="text"
          className="INput_search"
          value={value}
          onChange={onchange}
          placeholder={placeholder}
        />
        {!cancel && (
          <Button
            fz={14}
            w={80}
            radius={8}
            bg={"#1570EF"}
            p={3}
            style={{ cursor: "pointer" }}
            onClick={() => setSearchFieldData("")}
          >
            Cancel
          </Button>
        )}
      </Flex>
    </>
  );
}
