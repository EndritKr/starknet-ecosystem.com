import { Box, Text, VStack } from "@chakra-ui/layout";
import { Button } from "@chakra-ui/react";
import Head from "next/head";

import Link from "../components/layout/Link";
import DecryptText from "../components/quantum/DecryptText";
import PixelGlow from "../components/quantum/PixelGlow";
import { useTranslate } from "../context/TranslateProvider";

export default function FourOhFour() {
  const { t } = useTranslate();

  return (
    <>
      <Head>
        <title>404 — Page Not Found | Starknet Ecosystem</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Box position="relative" zIndex={0} overflow="hidden">
        <PixelGlow
          top={0}
          right={0}
          w={{ base: "100%", md: "60%" }}
          h="520px"
          zIndex={-1}
          seed={404}
          cell={10}
          reach={0.6}
          sx={{
            maskImage: "linear-gradient(to bottom, black 45%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent)",
          }}
        />
        <VStack spacing={6} pt={36} pb={24} px={4} textAlign="center">
          <Text
            fontSize={{ base: "7xl", md: "9xl" }}
            fontFamily="var(--font-geist-pixel-square)"
            fontWeight="500"
            color="accent.500"
            lineHeight="1"
            sx={{ textShadow: "1px 1px 0 rgba(240,90,40,0.3), 0 0 40px rgba(240,90,40,0.15)" }}
          >
            <DecryptText text={t.notFound.title || "404"} duration={1400} delay={200} />
          </Text>
          <Text fontSize="xl" fontWeight="600" color="text.primary">
            {t.notFound.subtitle || "Page not found"}
          </Text>
          <Text fontSize="md" color="text.secondary" maxW="400px">
            {t.notFound.description || "The page you're looking for doesn't exist or has been moved."}
          </Text>
          <Link href="/">
            <Button variant="solid" size="lg">
              {t.notFound.go_home || "Go back home"}
            </Button>
          </Link>
        </VStack>
      </Box>
    </>
  );
}
