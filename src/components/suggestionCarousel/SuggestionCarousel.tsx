import { Box, Image } from "@mantine/core";
import { Carousel } from "@mantine/carousel";

export default function SuggestionCarousel({ image, gridlist }: any) {
  return (
    <>
      <Box my={gridlist ? "5" : "0"}>
        <Carousel dragFree withIndicators>
          {[1, 1, 1, 1].map((_, i) => {
            return (
              <Carousel.Slide key={i}>
                  <Image
                    src={image}
                    h={gridlist && 178}
                    w={gridlist ? "100%": "100%"}
                    style={{
                      objectFit: gridlist ? "cover" : "contain",
                      height: "auto",
                      
                    }}
                  />
              </Carousel.Slide>
            );
          })}
        </Carousel>
      </Box>
    </>
  );
}
