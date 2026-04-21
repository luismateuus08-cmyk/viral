import { useState } from "react";
import LandingScreen from "@/screens/LandingScreen";
import VideoScreen from "@/screens/VideoScreen";
import WithdrawScreen from "@/screens/WithdrawScreen";
import FinalScreen from "@/screens/FinalScreen";
import burgerville from "@/assets/burgerville-logo.webp";
import always from "@/assets/always-logo.webp";
import xumo from "@/assets/xumo-logo.webp";

type Screen = "landing" | "video1" | "video2" | "video3" | "withdraw" | "final";

const videoData = {
  video1: {
    embedId: "14147115-5ad8-4e75-bbd7-3e60dc6928cb",
    embedUrl:
      "https://player-vz-1bf600fc-870.tv.pandavideo.com.br/embed/?v=4ab39c51-79c3-4a65-94ce-01281e40e47a",
    title: "Burgerville Big Sassy Cheeseburger",
    views: "251K",
    daysAgo: "4 days ago",
    channelName: "Burgerville",
    channelLogo: burgerville,
  },
  video2: {
    embedId: "44e26afe-f3fc-4096-b48f-7df43488d9c0",
    embedUrl:
      "https://player-vz-1bf600fc-870.tv.pandavideo.com.br/embed/?v=db4a97b3-e366-4629-a524-3089dfd706f7",
    title: "Always Ultra Thin – Fear No Gush",
    views: "1.1M",
    daysAgo: "15 days ago",
    channelName: "Always",
    channelLogo: always,
  },
  video3: {
    embedId: "8def55e0-a171-47b2-8726-e3116a84a3d7",
    embedUrl:
      "https://player-vz-1bf600fc-870.tv.pandavideo.com.br/embed/?v=bb2cbad4-2aea-4f3a-a9e9-195eca3d5593",
    title: "Losing is Hard",
    views: "45K",
    daysAgo: "2 days ago",
    channelName: "Xumo",
    channelLogo: xumo,
  },
};

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [balance, setBalance] = useState(0);

  const handleVideoComplete = (nextScreen: Screen, earnAmount: number = 60) => {
    setBalance((prev) => prev + earnAmount);
    setCurrentScreen(nextScreen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "landing":
        return <LandingScreen onStart={() => setCurrentScreen("video1")} />;
      case "video1":
        return (
          <VideoScreen
            balance={balance}
            videoData={videoData.video1}
            onComplete={() => handleVideoComplete("video2")}
          />
        );
      case "video2":
        return (
          <VideoScreen
            balance={balance}
            videoData={videoData.video2}
            onComplete={() => handleVideoComplete("video3")}
          />
        );
      case "video3":
        return (
          <VideoScreen
            balance={balance}
            videoData={videoData.video3}
            onComplete={() => handleVideoComplete("withdraw")}
          />
        );
      case "withdraw":
        return (
          <WithdrawScreen
            balance={balance}
            onWithdraw={() => setCurrentScreen("final")}
          />
        );
      case "final":
        return <FinalScreen balance={balance} />;
      default:
        return <LandingScreen onStart={() => setCurrentScreen("video1")} />;
    }
  };

  return <div className="max-w-lg mx-auto">{renderScreen()}</div>;
};

export default Index;
