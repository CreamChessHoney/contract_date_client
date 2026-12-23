import { useState } from "react";
import type { RegisterTicket, TicketDetails } from "@/domain/tickets/ticket";
import TicketDetailsForm from "./registration/detailsform";
import TicketQuestionsForm from "./registration/questionsform";

interface AddTicketFormProps {
    onRegister: RegisterTicket;
    onCancel: () => void;
}

export default function AddTicketForm({ onRegister, onCancel }: AddTicketFormProps) {
    const [draft, setDraft] = useState<TicketDetails | null>(null);

    return (
        <>
            <TicketDetailsForm
                hidden={draft !== null}
                onNext={setDraft}
                onCancel={onCancel}
            />
            <TicketQuestionsForm
                active={draft !== null}
                onBack={() => setDraft(null)}
                onCancel={onCancel}
                onRegister={async questions => {
                    if (draft) await onRegister({ ...draft, questions });
                }}
            />
        </>
    );
}
