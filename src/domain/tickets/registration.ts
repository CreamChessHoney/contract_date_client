import type { TicketDetails } from "./ticket";

export const descriptionLimit = 300;
export const minQuestions = 1;
export const maxQuestions = 3;
export const splitPayment = "칼N빵";

export interface TicketSchedule {
    day: string;
    start: string;
    end: string;
}

interface DetailsInput {
    place: string;
    description: string;
    schedule: TicketSchedule;
}

export function hasRequiredDetails({ place, description, schedule }: DetailsInput) {
    return Boolean(place.trim() && description.trim() && schedule.day && schedule.start && schedule.end);
}

interface TicketConditions {
    location: string;
    age: string;
    contact: string;
    payment: string;
    price: string;
}

export function buildTicketDetails(
    { place, description, schedule }: DetailsInput,
    { location, age, contact, payment, price }: TicketConditions,
): TicketDetails {
    const tags = [age, contact, payment];
    if (payment === splitPayment && price) tags.push(`인당 ${price}만원`);
    return {
        place: place.trim(),
        location,
        day: schedule.day,
        time: `${schedule.start}~${schedule.end}`,
        des: description.trim(),
        tags,
    };
}

export function parseTicketQuestions(values: string[]): string[] | null {
    const questions = values.map(value => value.trim());
    if (questions.length < minQuestions || questions.length > maxQuestions || questions.includes("")) {
        return null;
    }
    return questions;
}
