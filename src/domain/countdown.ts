const dayMs = 24 * 60 * 60 * 1000;
const koreaOffsetMs = 9 * 60 * 60 * 1000;
const christmasDay = Date.UTC(2026, 11, 25) / dayMs;

export function christmasCountdown(now: number) {
    const today = Math.floor((now + koreaOffsetMs) / dayMs);
    const remaining = christmasDay - today;
    if (remaining === 0) return "D-DAY";
    return remaining > 0 ? `D-${remaining}` : `D+${-remaining}`;
}

export function untilKoreanMidnight(now: number) {
    return dayMs - (now + koreaOffsetMs) % dayMs;
}
