import React, { useEffect } from "react";
import { useBotStore } from "../store/botStore";
import { getMockBots, updateBots } from "../utils/mockBotApi";
import BotCard from "../components/BotCard";

export default function BotStatus() {
  const bots = useBotStore((s) => s.bots);
  const setBots = useBotStore((s) => s.setBots);

  console.log("BOTS VALUE:", bots);

  // Prevent crash:
  if (!Array.isArray(bots)) {
    console.warn("Bots is NOT an array. Fix store.");
    return <div className="text-red-500 text-center py-5">Bot store is invalid.</div>;
  }

  const visibleBots = bots.slice(0, 10);

  return (
    <div className="py-6">
      <h2>BOTS PAGE</h2>

      <div className="grid grid-cols-2 gap-4">
        {visibleBots.map((bot) => (
          <BotCard key={bot.id} bot={bot} />
        ))}
      </div>
    </div>
  );
}
