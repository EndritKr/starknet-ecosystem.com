import { hashSeed } from "./nebula";
import PixelGlow from "./PixelGlow";

// Mini pixel nebula revealed in the top-right corner of a card on hover.
// The card needs role="group", position="relative" and zIndex={0} (so the glow stays behind its content).
function HoverNebula({ seedKey }: { seedKey: string }) {
  return (
    <PixelGlow
      top={0}
      right={0}
      w="60%"
      h="70%"
      zIndex={-1}
      seed={hashSeed(seedKey)}
      cell={6}
      reach={0.9}
      animate={false}
      opacity={0}
      transition="opacity 0.5s ease"
      _groupHover={{ opacity: 1 }}
      sx={{
        maskImage: "radial-gradient(circle at 100% 0, black 20%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(circle at 100% 0, black 20%, transparent 70%)",
      }}
    />
  );
}

export default HoverNebula;
