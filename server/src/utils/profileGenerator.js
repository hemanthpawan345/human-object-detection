export const generateProfile = () => {
  const names = ["VisionFox", "NeonWatcher", "HumanScope", "PixelGuard"];
  const colors = ["#ff6b6b", "#4dabf7", "#51cf66", "#845ef7"];

  return {
    displayName: names[Math.floor(Math.random() * names.length)],
    accentColor: colors[Math.floor(Math.random() * colors.length)],
    avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${Date.now()}`,
    bio: "Detecting humans, one frame at a time."
  };
};
