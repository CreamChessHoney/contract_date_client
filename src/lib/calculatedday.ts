function calculateDDay(targetDateStr: string) {
    const today = new Date();
    const targetDate = new Date(targetDateStr);

    const diffTime = targetDate.getTime() - today.getTime();

    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
}

const targetDateStr = '2026-12-25';
const dDay = calculateDDay(targetDateStr);

export default dDay;