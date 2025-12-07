import { useEffect } from "react";
import { useBotStore } from "../store/botStore";
import { getMockBots, updateBots } from "../utils/mockBotApi";

export default function BotInit() {
    const setBots = useBotStore((s) => s.setBots);
    const bots = useBotStore((s) => s.bots);

    useEffect(() => {
        let firstLoad = true;

        const update = () => {
            setBots((prev) => {
                // First time → load 10 bots
                if (firstLoad || !Array.isArray(prev) || prev.length === 0) {
                    firstLoad = false;
                    return getMockBots();
                }
                // After that → update bot telemetry
                return updateBots(prev);
            });
        };

        update(); // run immediately on app load

        const id = setInterval(update, 10000); // update every 10s
        return () => clearInterval(id);
    }, [setBots]);

    return null; // invisible component
}
