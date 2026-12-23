'use client'

import styled from "@emotion/styled";
import { useEffect, useId, useImperativeHandle, useRef, type ReactNode, type Ref } from "react";

interface ModalAction {
    label: string;
    onClick?: () => void;
}

export interface ModalOptions {
    title: string;
    hideTitle?: boolean;
    content?: ReactNode;
    description?: string;
    showCloseButton?: boolean;
    primaryAction?: ModalAction;
    secondaryAction?: ModalAction;
}

export interface ModalHandle {
    dismiss: () => void;
}

interface ModalProps {
    options: ModalOptions;
    onClose: () => void;
    step?: string;
    placement?: "center" | "bottom";
    ref?: Ref<ModalHandle>;
}

const Modal = ({ options, onClose, step, placement = "center", ref }: ModalProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const layoutRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const previousStep = useRef(step);
    const titleId = useId();
    const descriptionId = useId();
    const { title, hideTitle, content, description, showCloseButton, primaryAction, secondaryAction } = options;

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        dialog.showModal();
        titleRef.current?.focus({ preventScroll: true });

        return () => dialog.close();
    }, []);

    useEffect(() => {
        const stepChanged = previousStep.current !== step;
        previousStep.current = step;
        if (!stepChanged || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const animation = layoutRef.current?.animate(
            [{ opacity: 0.45, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }],
            { duration: 160, easing: "ease-out" },
        );

        return () => animation?.cancel();
    }, [step]);

    const dismiss = async () => {
        const dialog = dialogRef.current;
        if (!dialog?.open || dialog.hasAttribute("data-closing")) return;

        dialog.setAttribute("data-closing", "");
        await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
        if (!dialog.open) return;

        dialog.close();
        onClose();
    };

    useImperativeHandle(ref, () => ({ dismiss }));

    return (
        <ModalDialog
            ref={dialogRef}
            data-placement={placement}
            aria-label={hideTitle ? title : undefined}
            aria-labelledby={hideTitle ? undefined : titleId}
            aria-describedby={description ? descriptionId : undefined}
            onCancel={(event) => {
                // File inputs also emit a bubbling cancel event when their picker closes.
                if (event.target !== event.currentTarget) return;

                event.preventDefault();
                dismiss();
            }}
            onClickCapture={(event) => {
                if (event.currentTarget.hasAttribute("data-closing")) {
                    event.preventDefault();
                    event.stopPropagation();
                }
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) dismiss();
            }}
        >
            <ModalLayout ref={layoutRef}>
                {showCloseButton && (
                    <CloseButton type="button" onClick={dismiss}>닫기</CloseButton>
                )}
                {!hideTitle && (
                    <ModalTitle ref={titleRef} id={titleId} tabIndex={-1} aria-live="polite">
                        {title}
                    </ModalTitle>
                )}
                {content != null && <ModalContent className="modal-content">{content}</ModalContent>}
                {description && <ModalDescription id={descriptionId}>{description}</ModalDescription>}
                {(primaryAction || secondaryAction) && (
                    <ModalActions>
                        {primaryAction && (
                            <PrimaryButton type="button" onClick={primaryAction.onClick ?? dismiss}>
                                {primaryAction.label}
                            </PrimaryButton>
                        )}
                        {secondaryAction && (
                            <SecondaryButton type="button" onClick={secondaryAction.onClick ?? dismiss}>
                                {secondaryAction.label}
                            </SecondaryButton>
                        )}
                    </ModalActions>
                )}
            </ModalLayout>
        </ModalDialog>
    );
};

export default Modal;

const ModalDialog = styled.dialog`
    position: fixed;
    inset: 0;
    margin: auto;
    width: min(100% - 32px, 360px);
    max-width: none;
    max-height: calc(100dvh - 32px);
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid #2d2e32;
    border-radius: 32px;
    background: #16181b;
    color: #fff;
    box-shadow: 0 22px 40px rgba(0, 0, 0, 0.65);
    font-family: var(--font-pretendard);
    --modal-offset: translateY(8px) scale(0.98);
    --modal-duration: 180ms;
    opacity: 0;
    transform: var(--modal-offset);
    transition: opacity var(--modal-duration) ease, transform var(--modal-duration) ease;

    &[data-placement="bottom"] {
        inset-block-start: auto;
        width: min(100% - 28px, 366px);
        max-height: calc(100dvh - 16px);
        border: 0;
        border-radius: 0;
        background: transparent;
        box-shadow: none;
        --modal-offset: translateY(100%);
        --modal-duration: 280ms;
    }

    &[open]:not([data-closing]) {
        opacity: 1;
        transform: none;
    }

    &::backdrop {
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(8px);
        opacity: 0;
        transition: opacity var(--modal-duration) ease;
    }

    &[data-placement="bottom"]::backdrop {
        background: #14141499;
        backdrop-filter: blur(5px);
    }

    &[open]:not([data-closing])::backdrop {
        opacity: 1;
    }

    @starting-style {
        &[open]:not([data-closing]) {
            opacity: 0;
            transform: var(--modal-offset);
        }

        &[open]:not([data-closing])::backdrop {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;

        &::backdrop {
            transition: none;
        }
    }

    button:focus-visible {
        outline: 2px solid #FFBF00;
        outline-offset: 2px;
    }
`;

const ModalLayout = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 24px;
    min-height: 140px;
    padding: 24px min(7vw, 26px) 16px;
    text-align: center;

    [data-placement="bottom"] > & {
        display: block;
        min-height: 0;
        padding: 0;
        text-align: start;
    }
`;

const ModalTitle = styled.h2`
    font-size: 14px;
    font-weight: 500;
    line-height: 1.35;

    &:focus {
        outline: none;
    }
`;

const ModalContent = styled.div`
    min-width: 0;

    img {
        display: block;
        max-width: 100%;
        height: auto;
        margin-inline: auto;
    }
`;

const ModalDescription = styled.p`
    color: rgba(255, 255, 255, 0.7);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;

    .modal-content + & {
        margin-block: 16px 20px;
    }
`;

const ModalActions = styled.div`
    display: grid;
    gap: 6px;
`;

const PrimaryButton = styled.button`
    min-height: 27px;
    padding: 4px 10px;
    border: 0;
    border-radius: 8px;
    background: #FFBF00;
    color: #921D1D;
    font: inherit;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
`;

const SecondaryButton = styled.button`
    justify-self: center;
    min-height: 24px;
    padding: 2px 6px;
    border: 0;
    background: none;
    color: #e06161;
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
`;

const CloseButton = styled(SecondaryButton)`
    align-self: flex-end;
    margin-inline-end: -6px;
`;
