import { Box, Flex, Grid, SimpleGrid, Text } from "@chakra-ui/layout";
import { Avatar, Button, Icon, Link as ChakraLink } from "@chakra-ui/react";
import { faGithub, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Head from "next/head";
import type { FC, ReactNode } from "react";

import { allProjects } from "../../data/ecosystem";
import { STARKNET_L1_REPO_URL, STARKNET_L1_URL } from "../components/l1/l1";
import L1Roadmap from "../components/l1/L1Roadmap";
import { L1Countdown, L1Eyebrow, L1Stats } from "../components/l1/RoadToL1Section";
import DecryptText from "../components/quantum/DecryptText";
import PixelGlow from "../components/quantum/PixelGlow";
import { useTranslate } from "../context/TranslateProvider";
import { getProjectLogoSrc } from "../services/project-logo";

const PIXEL_FONT = "var(--font-geist-pixel-square)";
const STRKBTC_ID = "dcaeb5bb-2fcd-4ec0-af01-e0d83704cd77";

// strkBTC first, then live privacy projects from the directory
const PRIVACY_PROJECTS = [
  ...allProjects.filter((p) => p.id === STRKBTC_ID),
  ...allProjects.filter((p) => p.id !== STRKBTC_ID && p.tags.includes("privacy") && p.isLive && !p.isHidden),
].slice(0, 8);

function SectionHeader({ index, title, description }: { index: string; title: string; description?: string }) {
  return (
    <Box mb={10} maxW="720px">
      <Flex align="center" gap={3} mb={4}>
        <Text fontSize="14px" color="accent.500" fontFamily={PIXEL_FONT}>
          {index}
        </Text>
        <Box w="40px" h="1px" bg="whiteAlpha.300" />
      </Flex>
      <Text fontSize={{ base: "28px", md: "36px" }} fontWeight="700" color="white" letterSpacing="-0.03em">
        {title}
        <Text as="span" color="accent.500">.</Text>
      </Text>
      {description && (
        <Text fontSize="16px" color="gray.500" lineHeight="1.7" mt={3}>
          {description}
        </Text>
      )}
    </Box>
  );
}

function InfoCard({ title, children, kicker }: { title: string; children: ReactNode; kicker?: string }) {
  return (
    <Box p={6} border="1px solid" borderColor="whiteAlpha.100" bg="#0F0F13" transition="border-color 0.2s ease" _hover={{ borderColor: "violet.500" }}>
      {kicker && (
        <Text fontSize="11px" color="accent.500" fontFamily={PIXEL_FONT} letterSpacing="0.05em" mb={3}>
          {kicker}
        </Text>
      )}
      <Text fontSize="lg" fontWeight="600" color="white" mb={3}>
        {title}
      </Text>
      <Text fontSize="14px" color="gray.400" lineHeight="1.7">
        {children}
      </Text>
    </Box>
  );
}

const L1Page: FC = () => {
  const { t, locale } = useTranslate();
  const activeLocale = locale || "en";

  const reasons = [
    {
      title: t.l1?.why_math_title || "Elliptic-curve signatures are exposed",
      text:
        t.l1?.why_math_text ||
        "For the elliptic-curve signatures used by Bitcoin, Ethereum and many other blockchains, a quantum algorithm already shows how to recover a private key from its public key. Running it at that scale needs a more powerful quantum computer than exists today.",
    },
    {
      title: t.l1?.why_time_title || "Settlement runs on Ethereum's timetable",
      text:
        t.l1?.why_time_text ||
        "Today, Ethereum provides the final record of Starknet's transactions, so the cryptography securing final settlement changes on Ethereum's timetable. An independent base layer lets Starknet act on both.",
    },
    {
      title: t.l1?.why_stark_title || "STARKs are already hash-based",
      text:
        t.l1?.why_stark_text ||
        "STARK proofs are built on hash functions. The original 2018 STARK paper had \"post-quantum secure\" in its title, and StarkWare has run STARK proofs in production since June 2020, across more than $1 trillion in volume.",
    },
  ];

  const principles = [
    {
      title: t.l1?.principle_simplicity || "Simplicity",
      text:
        t.l1?.principle_simplicity_text ||
        "The base layer holds and moves assets. Applications run on the layers above, leaving less code to attack.",
    },
    {
      title: t.l1?.principle_deliberation || "Deliberation",
      text:
        t.l1?.principle_deliberation_text ||
        "You choose how long a transaction waits before it becomes final, so you have time to stop a transfer you never authorised.",
    },
    {
      title: t.l1?.principle_agility || "Agility",
      text:
        t.l1?.principle_agility_text ||
        "Several signature schemes are supported. If one comes under threat, you move to another the network already supports.",
    },
    {
      title: t.l1?.principle_vigilance || "Vigilance",
      text:
        t.l1?.principle_vigilance_text ||
        "Security teams can broadcast alerts. You choose which ones to trust and whether they can extend the delay on your transactions.",
    },
  ];

  return (
    <>
      <Head>
        <title>{t.l1?.seo_title || "Starknet L1 | Post-Quantum Base Layer for STRK"}</title>
        <meta
          name="description"
          content={
            t.l1?.seo_description ||
            "Starknet L1 is a post-quantum base layer for STRK: hash-based signatures from day one, public testnet in early 2027, mainnet targeted for Q1 2027."
          }
        />
        <meta property="og:title" content={t.l1?.seo_title || "Starknet L1 | Post-Quantum Base Layer for STRK"} />
        <meta property="og:type" content="website" />
      </Head>
      <Box w="full" bg="black" minH="100vh" pt={32} pb={24} px={{ base: 6, md: 12, lg: 24 }} position="relative" zIndex={0}>
        <PixelGlow
          top={0}
          right={0}
          w={{ base: "100%", md: "60%" }}
          h="680px"
          zIndex={-1}
          seed={7}
          cell={10}
          reach={0.62}
          sx={{
            maskImage: "linear-gradient(to bottom, black 45%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent)",
          }}
        />

        {/* Hero */}
        <Flex direction={{ base: "column", lg: "row" }} justify="space-between" align={{ base: "flex-start", lg: "flex-end" }} gap={12} mb={24}>
          <Box maxW="820px">
            <L1Eyebrow label={t.l1?.eyebrow || "Starknet L1"} />
            <Text
              fontSize={{ base: "48px", md: "72px", lg: "96px" }}
              fontWeight="700"
              color="white"
              lineHeight="0.95"
              letterSpacing="-0.04em"
              mt={8}
              mb={8}
            >
              {t.l1?.hero_title_1 || "Post-quantum."}
              <br />
              <Text
                as="span"
                color="accent.500"
                fontFamily={PIXEL_FONT}
                fontWeight="500"
                letterSpacing="0"
                sx={{ textShadow: "1px 1px 0 rgba(240,90,40,0.3), 0 0 40px rgba(240,90,40,0.15)" }}
              >
                <DecryptText text={t.l1?.hero_title_2 || "AI-ready."} delay={300} duration={1400} />
              </Text>
            </Text>
            <Text fontSize={{ base: "16px", md: "20px" }} color="gray.400" maxW="640px" lineHeight="1.6">
              {t.l1?.hero_description ||
                "Starknet L1 is a new base layer for STRK. Every signature on it will be hash-based from launch. Public testnet within 45 days of the December 3 announcement, mainnet targeted for Q1 2027."}
            </Text>
            <Flex gap={4} mt={10} flexWrap="wrap">
              <ChakraLink href={STARKNET_L1_URL} isExternal _hover={{ textDecoration: "none" }}>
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
                  rightIcon={<Icon as={FontAwesomeIcon} icon={faUpRightFromSquare} boxSize={3} />}
                >
                  {t.l1?.cta_paper || "Read the vision paper"}
                </Button>
              </ChakraLink>
              <ChakraLink href={STARKNET_L1_REPO_URL} isExternal _hover={{ textDecoration: "none" }}>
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
                  leftIcon={<Icon as={FontAwesomeIcon} icon={faGithub} />}
                >
                  {t.l1?.cta_code || "Node code"}
                </Button>
              </ChakraLink>
            </Flex>
          </Box>
          <L1Countdown size="96px" />
        </Flex>

        <Box mb={24}>
          <L1Stats />
        </Box>

        {/* 01 Why */}
        <Box mb={24}>
          <SectionHeader index="01" title={t.l1?.why_title || "Why Starknet is building it"} />
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
            {reasons.map((reason) => (
              <InfoCard key={reason.title} title={reason.title}>
                {reason.text}
              </InfoCard>
            ))}
          </SimpleGrid>
        </Box>

        {/* 02 Principles */}
        <Box mb={24}>
          <SectionHeader
            index="02"
            title={t.l1?.principles_title || "Four design rules"}
            description={t.l1?.principles_description || "Starknet L1 will be lean, decentralised and permissionless."}
          />
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={4}>
            {principles.map((principle, i) => (
              <InfoCard key={principle.title} title={principle.title} kicker={String(i + 1).padStart(2, "0")}>
                {principle.text}
              </InfoCard>
            ))}
          </SimpleGrid>
        </Box>

        {/* 03 Roadmap */}
        <Box mb={24}>
          <SectionHeader
            index="03"
            title={t.l1?.roadmap_title || "Roadmap"}
            description={t.l1?.roadmap_description || "Steps and targets from l1.starknet.io. The testnet date is our estimate (announcement + 45 days)."}
          />
          <L1Roadmap />
        </Box>

        {/* 04 What we know */}
        <Box mb={24}>
          <SectionHeader index="04" title={t.l1?.means_title || "What we know so far"} />
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
            <InfoCard title={t.l1?.holders_title || "Announced"} kicker="l1.starknet.io">
              {t.l1?.holders_text ||
                "At mainnet, the new chain becomes the source of truth for STRK ownership, and the STRK people hold today is its native asset. New STRK issuance will secure the base layer and the L2s on it, with supply converging to a hard cap. Starknet L2 is planned to settle on L1 shortly after the public testnet; apps and programmable privacy stay on L2."}
            </InfoCard>
            <InfoCard title={t.l1?.builders_title || "In the code (work in progress)"} kicker="github.com/starkware-libs/starknet-l1">
              {t.l1?.builders_text ||
                "The node is open source and written in Rust. Current scope: one token (STRK), no smart contracts, hash-based SLH-DSA signatures, and accounts with multisig, delayed transfers the owner can cancel, and watchers that can raise alerts. The repository says the design will change and the code is not audited."}
            </InfoCard>
          </SimpleGrid>
        </Box>

        {/* 05 Privacy projects */}
        <Box mb={24}>
          <SectionHeader
            index="05"
            title={t.l1?.projects_title || "Privacy apps live on Starknet today"}
            description={t.l1?.projects_description || "From the directory. They run on Starknet L2, which is planned to settle on L1."}
          />
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={0}>
            {PRIVACY_PROJECTS.map((project) => (
              <ChakraLink key={project.id} href={`/${activeLocale}/projects/${project.id}`} _hover={{ textDecoration: "none" }}>
                <Flex
                  p={5}
                  gap={4}
                  align="center"
                  border="1px solid"
                  borderColor="whiteAlpha.100"
                  transition="all 0.2s ease"
                  _hover={{ borderColor: "violet.500", bg: "violet.50" }}
                >
                  <Avatar size="md" name={project.name} src={getProjectLogoSrc(project)} borderRadius="0" />
                  <Box minW={0}>
                    <Text fontSize="14px" fontWeight="600" color="white" noOfLines={1}>
                      {project.name}
                    </Text>
                    <Text fontSize="11px" color="gray.500" textTransform="uppercase" letterSpacing="0.05em" noOfLines={1}>
                      {project.tags.slice(0, 2).join(" · ")}
                    </Text>
                  </Box>
                </Flex>
              </ChakraLink>
            ))}
          </Grid>
        </Box>

        {/* Follow */}
        <Flex
          p={{ base: 8, md: 12 }}
          border="1px solid"
          borderColor="whiteAlpha.200"
          justify="space-between"
          align={{ base: "flex-start", md: "center" }}
          direction={{ base: "column", md: "row" }}
          gap={6}
          _hover={{ borderColor: "violet.500" }}
          transition="border-color 0.2s ease"
        >
          <Box>
            <Text fontSize="lg" fontWeight="700" color="white" mb={2}>
              {t.l1?.follow_title || "Follow L1 on X"}
            </Text>
            <Text fontSize="14px" color="gray.500">
              {t.l1?.follow_text || "Every L1 update goes into our weekly Starknet recap, posted on Sundays."}
            </Text>
          </Box>
          <ChakraLink href="https://x.com/StarknetEco" isExternal _hover={{ textDecoration: "none" }} flexShrink={0}>
            <Button
              h="48px"
              px={6}
              bg="white"
              color="black"
              borderRadius="0"
              fontWeight="500"
              fontSize="13px"
              _hover={{ bg: "accent.500", color: "white" }}
              leftIcon={<Icon as={FontAwesomeIcon} icon={faXTwitter} />}
              rightIcon={<Icon as={FontAwesomeIcon} icon={faArrowRight} boxSize={3} />}
            >
              @StarknetEco
            </Button>
          </ChakraLink>
        </Flex>
        {/* Sources */}
        <Text fontSize="12px" color="gray.600" mt={10}>
          {t.l1?.sources || "Sources:"}{" "}
          <ChakraLink href={STARKNET_L1_URL} isExternal color="gray.400" _hover={{ color: "white" }}>
            l1.starknet.io
          </ChakraLink>
          {" · "}
          <ChakraLink href={STARKNET_L1_REPO_URL} isExternal color="gray.400" _hover={{ color: "white" }}>
            github.com/starkware-libs/starknet-l1
          </ChakraLink>
        </Text>
      </Box>
    </>
  );
};

export default L1Page;
