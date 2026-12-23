import { useState } from "react";
import Modal, { type ModalOptions } from "@/components/common/modal";

type SubmissionStep = "check" | "complete";

export default function SubmissionDialog({ onClose }: { onClose: () => void }) {
    const [step, setStep] = useState<SubmissionStep>("check");
    const options: Record<SubmissionStep, ModalOptions> = {
        check: {
            title: "고칠 내용은 없는지 한 번 더 확인해 주세요!",
            primaryAction: { label: "제출 완료하기", onClick: () => setStep("complete") },
            secondaryAction: { label: "취소" },
        },
        complete: {
            title: "지원이 완료되었어요!",
            primaryAction: { label: "돌아가기" },
        },
    };
    return <Modal step={step} options={options[step]} onClose={onClose} />;
}
