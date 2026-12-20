import { Box, Flex, Grid, Text } from "@chakra-ui/layout";

import { useTranslate } from "../../context/TranslateProvider";

import { useDaysToL1Testnet } from "./l1";

type StepStatus = "done" | "next" | "upcoming";

type Step = {
  key: string;
  title: string;
  when: string;
  status: StepStatus;
};

const PIXEL_FONT = "var(--font-geist-pixel-square)";

function StepMarker({ status }: { status: StepStatus }) {
  if (status === "done") return <Box w="10px" h="10px" bg="accent.500" />;
  if (status === "next") {
    return (
      <Box
        w="10px"
        h="10px"
        bg="violet.500"
        boxShadow="0 0 12px rgba(140, 82, 224, 0.8)"
        sx={{
          animation: "l1-step-pulse 1.6s ease-in-out infinite",
          "@keyframes l1-step-pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
        }}
      />
    );
  }
  return <Box w="10px" h="10px" border="1px solid" borderColor="whiteAlpha.400" />;
}

// Starknet L1 roadmap as a five-step timeline (horizontal on desktop, vertical on mobile).
function L1Roadmap() {
  const { t } = useTranslate();
  const daysLeft = useDaysToL1Testnet();

  let testnetWhen = t.l1?.step_testnet_when || "Target: mid-January 2027";
  if (daysLeft !== null && daysLeft > 0) {
    testnetWhen = (t.l1?.days_left || "{days} days left").replace("{days}", String(daysLeft));
  }

  const steps: Step[] = [
    { key: "paper", title: t.l1?.step_paper || "Vision paper", when: t.l1?.step_paper_when || "Dec 3, 2026", status: "done" },
    { key: "code", title: t.l1?.step_code || "Open-source node code", when: t.l1?.step_code_when || "Dec 8, 2026", status: "done" },
    { key: "vote", title: t.l1?.step_vote || "Tech docs & governance vote", when: t.l1?.step_vote_when || "Coming weeks", status: "next" },
    { key: "testnet", title: t.l1?.step_testnet || "Public testnet", when: testnetWhen, status: "upcoming" },
    { key: "mainnet", title: t.l1?.step_mainnet || "Mainnet", when: t.l1?.step_mainnet_when || "Target: Q1 2027", status: "upcoming" },
  ];

  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(5, 1fr)" }} gap={0}>
      {steps.map((step, index) => (
        <Flex
          key={step.key}
          direction={{ base: "row", md: "column" }}
          gap={{ base: 4, md: 5 }}
          py={{ base: 4, md: 0 }}
          pr={{ base: 0, md: 6 }}
          position="relative"
        >
          {/* Marker + connecting line */}
          <Flex direction={{ base: "column", md: "row" }} align="center" gap={0} pt={{ base: 1, md: 0 }}>
            <StepMarker status={step.status} />
            {index < steps.length - 1 && (
              <Box
                flex="1"
                minW={{ base: "1px", md: "40px" }}
                minH={{ base: "40px", md: "1px" }}
                w={{ base: "1px", md: "full" }}
                h={{ base: "full", md: "1px" }}
                bg={step.status === "done" ? "accent.500" : "whiteAlpha.200"}
              />
            )}
          </Flex>
          <Box>
            <Text fontSize="10px" color="gray.500" fontFamily={PIXEL_FONT} letterSpacing="0.05em" mb={2}>
              {String(index + 1).padStart(2, "0")}
            </Text>
            <Text fontSize="15px" fontWeight="600" color={step.status === "upcoming" ? "gray.300" : "white"} mb={1}>
              {step.title}
            </Text>
            <Text
              fontSize="13px"
              color={step.key === "testnet" && daysLeft !== null && daysLeft > 0 ? "accent.500" : "gray.500"}
              fontFamily={step.key === "testnet" ? PIXEL_FONT : undefined}
            >
              {step.when}
            </Text>
          </Box>
        </Flex>
      ))}
    </Grid>
  );
}

export default L1Roadmap;
