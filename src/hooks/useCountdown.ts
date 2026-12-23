import { useSyncExternalStore } from "react";
import { christmasCountdown, untilKoreanMidnight } from "@/domain/countdown";

function subscribe(onChange: () => void) {
    let timer: number;
    function refresh() {
        window.clearTimeout(timer);
        onChange();
        timer = window.setTimeout(refresh, untilKoreanMidnight(Date.now()));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
        window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", refresh);
    };
}

export default function useCountdown() {
    return useSyncExternalStore(subscribe, () => christmasCountdown(Date.now()), () => "D-…");
}
