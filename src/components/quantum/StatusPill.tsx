import { Box, Flex, Text } from "@chakra-ui/layout";

type StatusPillProps = {
  color: string;
  label: string;
  glow?: boolean;
};

// Mainnet / testnet status shown as a small pill with a colored dot.
function StatusPill({ color, label, glow = false }: StatusPillProps) {
  return (
    <Flex
      align="center"
      gap={2}
      h="26px"
      px={3}
      border="1px solid"
      borderColor="whiteAlpha.300"
      borderRadius="full"
      bg="rgba(11, 11, 14, 0.85)"
      position="relative"
      flexShrink={0}
    >
      <Box w="6px" h="6px" borderRadius="full" bg={color} boxShadow={glow ? `0 0 8px ${color}` : "none"} />
      <Text fontSize="10px" color="gray.400" textTransform="uppercase" letterSpacing="0.1em">
        {label}
      </Text>
    </Flex>
  );
}

export default StatusPill;
