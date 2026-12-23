import { useSyncExternalStore } from "react";

const dayMs = 24 * 60 * 60 * 1000;
const koreaOffsetMs = 9 * 60 * 60 * 1000;
const christmasDay = Date.UTC(2026, 11, 25) / dayMs;

function getCountdown() {
    const today = Math.floor((Date.now() + koreaOffsetMs) / dayMs);
    const remaining = christmasDay - today;
    if (remaining === 0) return "D-DAY";
    return remaining > 0 ? `D-${remaining}` : `D+${-remaining}`;
}

function subscribe(onChange: () => void) {
    let timer: number;
    function refresh() {
        window.clearTimeout(timer);
        onChange();
        const untilMidnight = dayMs - (Date.now() + koreaOffsetMs) % dayMs;
        timer = window.setTimeout(refresh, untilMidnight);
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
        window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", refresh);
    };
}

export default function useCountdown() {
    return useSyncExternalStore(subscribe, getCountdown, () => "D-…");
}
