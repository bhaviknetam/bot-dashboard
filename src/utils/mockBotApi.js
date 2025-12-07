// Utility: linear interpolation for smooth movement
function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

/**
 * Create 10 mock bots with technical-looking data
 */
export function getMockBots() {
  return Array.from({ length: 10 }, (_, i) => {
    const statuses = ["idle", "busy", "charging", "error"];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    return {
      id: i + 1,
      name: `BOT-${String(i + 1).padStart(2, "0")}`,
      battery: Math.floor(Math.random() * 70) + 30, // 30–100%
      status,
      currentTask:
        status === "busy" ? `JOB-${Math.ceil(Math.random() * 50)}` : null,
      speed: Number((Math.random() * 2 + 0.3).toFixed(2)),
      lastUpdated: new Date().toLocaleTimeString(),

      // for map
      x: Math.floor(Math.random() * 800),
      y: Math.floor(Math.random() * 400),
    };
  });
}

/**
 * Simulation step: update battery, status, speed, tasks
 */
export function updateBots(prevBots) {
  return prevBots.map((b) => {
    let { battery, status } = b;
    let speed = b.speed;

    // Busy bots drain faster
    if (status === "busy") {
      battery -= Math.random() * 5;
      speed = Number((Math.random() * 2 + 0.7).toFixed(2));
    }

    // Idle bots drain slowly
    if (status === "idle") {
      battery -= Math.random() * 1.2;
      speed = 0;
    }

    // Charging bots gain battery
    if (status === "charging") {
      battery += Math.random() * 4;
      speed = 0;
    }

    // Error bots: barely drain, no movement
    if (status === "error") {
      battery -= Math.random() * 0.5;
      speed = 0;
    }

    // Clamp battery 0–100
    battery = Math.max(0, Math.min(100, battery));

    // Auto-switch rules
    if (battery < 10) {
      status = "charging";
    } else if (battery > 50 && status === "idle" && Math.random() < 0.25) {
      status = "busy";
    }

    const currentTask =
      status === "busy" ? `JOB-${Math.ceil(Math.random() * 50)}` : null;

    return {
      ...b,
      battery,
      status,
      speed,
      currentTask,
      lastUpdated: new Date().toLocaleTimeString(),
    };
  });
}

/**
 * Smooth random movement for bots on map
 */
export function moveBotsSmoothly(prevBots, width, height) {
  return prevBots.map((b) => {
    if (b.status === "idle" || b.status === "error") return b;

    const targetX = Math.random() * width;
    const targetY = Math.random() * height;

    return {
      ...b,
      x: lerp(b.x ?? width / 2, targetX, 0.12),
      y: lerp(b.y ?? height / 2, targetY, 0.12),
    };
  });
}
