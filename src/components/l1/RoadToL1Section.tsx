import { Box, Flex, SimpleGrid, Text } from "@chakra-ui/layout";
import { Button, Icon, Link as ChakraLink } from "@chakra-ui/react";
import { faArrowRight, faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { useTranslate } from "../../context/TranslateProvider";
import PixelGlow from "../quantum/PixelGlow";

import { STARKNET_L1_URL, useDaysToL1Testnet } from "./l1";
import L1Roadmap from "./L1Roadmap";

const PIXEL_FONT = "var(--font-geist-pixel-square)";

export function L1Eyebrow({ label }: { label: string }) {
  return (
    <Flex align="center" gap={3}>
      <Box w="40px" h="1px" bg="accent.500" />
      <Text fontSize="12px" color="accent.500" textTransform="uppercase" letterSpacing="0.2em" fontWeight="500">
        {label}
      </Text>
    </Flex>
  );
}

export function L1Stats() {
  const { t } = useTranslate();
  const stats = [
    { value: "100%", label: t.l1?.stat_signatures || "Hash-based signatures from day one" },
    { value: "STRK", label: t.l1?.stat_native || "Native asset of the base layer" },
    { value: t.l1?.stat_mainnet_value || "Q1 2027", label: t.l1?.stat_mainnet || "Mainnet target" },
  ];
  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} gap={0}>
      {stats.map((stat) => (
        <Box key={stat.label} p={6} border="1px solid" borderColor="whiteAlpha.100" bg="rgba(11, 11, 14, 0.6)">
          <Text fontSize="32px" color="white" fontFamily={PIXEL_FONT} lineHeight="1.1" mb={2}>
            {stat.value}
          </Text>
          <Text fontSize="11px" color="gray.500" textTransform="uppercase" letterSpacing="0.1em">
            {stat.label}
          </Text>
        </Box>
      ))}
    </SimpleGrid>
  );
}

export function L1Countdown({ size = "64px" }: { size?: string }) {
  const { t } = useTranslate();
  const daysLeft = useDaysToL1Testnet();
  const live = daysLeft !== null && daysLeft <= 0;
  return (
    <Box>
      <Text
        fontSize={size}
        color="accent.500"
        fontFamily={PIXEL_FONT}
        lineHeight="1"
        sx={{ textShadow: "1px 1px 0 rgba(240,90,40,0.3), 0 0 40px rgba(240,90,40,0.15)" }}
      >
        {live ? t.l1?.soon || "Soon" : daysLeft ?? "--"}
      </Text>
      {!live && (
        <Text fontSize="11px" color="gray.500" textTransform="uppercase" letterSpacing="0.15em" mt={3}>
          {t.l1?.days_to_testnet || "Days to public testnet (estimate)"}
        </Text>
      )}
    </Box>
  );
}

// Home page band: where Starknet L1 stands, with a link to the /l1 page.
function RoadToL1Section({ locale }: { locale: string }) {
  const { t } = useTranslate();

  return (
    <Box
      py={24}
      px={{ base: 6, md: 12, lg: 24 }}
      borderTop="1px solid"
      borderColor="whiteAlpha.100"
      position="relative"
      zIndex={0}
      overflow="hidden"
    >
      <PixelGlow
        top={0}
        right={0}
        w={{ base: "100%", md: "50%" }}
        h="420px"
        zIndex={-1}
        seed={101}
        cell={10}
        reach={0.6}
        animate={false}
        sx={{
          maskImage: "linear-gradient(to bottom, black 40%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent)",
        }}
      />

      <Flex
        direction={{ base: "column", lg: "row" }}
        justify="space-between"
        align={{ base: "flex-start", lg: "flex-end" }}
        gap={10}
        mb={16}
      >
        <Box maxW="640px">
          <L1Eyebrow label={t.l1?.eyebrow || "Starknet L1"} />
          <Text
            fontSize={{ base: "36px", md: "48px" }}
            fontWeight="700"
            color="white"
            letterSpacing="-0.03em"
            mt={6}
            mb={4}
          >
            {t.l1?.road_title || "Road to Starknet L1"}
            <Text as="span" color="accent.500">.</Text>
          </Text>
          <Text fontSize="16px" color="gray.500" lineHeight="1.7">
            {t.l1?.road_description ||
              "A new base layer for STRK, with hash-based signatures from launch. Where it stands, from l1.starknet.io."}
          </Text>
        </Box>
        <L1Countdown />
      </Flex>

      <Box mb={12}>
        <L1Roadmap />
      </Box>

      <L1Stats />

      <Flex gap={4} mt={10} flexWrap="wrap">
        <ChakraLink href={`/${locale}/l1`} _hover={{ textDecoration: "none" }}>
          <Button
            size="lg"
            h="56px"
            px={8}
            bg="white"
            color="black"
            borderRadius="0"
            fontWeight="500"
            fontSize="14px"
            _hover={{ bg: "accent.500", color: "white" }}
            rightIcon={<Icon as={FontAwesomeIcon} icon={faArrowRight} />}
          >
            {t.l1?.cta_discover || "Discover Starknet L1"}
          </Button>
        </ChakraLink>
        <ChakraLink href={STARKNET_L1_URL} isExternal _hover={{ textDecoration: "none" }}>
          <Button
            size="lg"
            h="56px"
            px={8}
            bg="transparent"
            color="white"
            border="1px solid"
            borderColor="whiteAlpha.300"
            borderRadius="0"
            fontWeight="500"
            fontSize="14px"
            _hover={{ borderColor: "violet.500" }}
            rightIcon={<Icon as={FontAwesomeIcon} icon={faUpRightFromSquare} boxSize={3} />}
          >
            {t.l1?.cta_paper || "Read the vision paper"}
          </Button>
        </ChakraLink>
      </Flex>
    </Box>
  );
}

export default RoadToL1Section;
