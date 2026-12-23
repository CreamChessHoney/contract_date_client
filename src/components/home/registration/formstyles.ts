import { css } from "@emotion/react";
import styled from "@emotion/styled";

export const FormLayout = styled.form`
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 577px;
    padding-bottom: max(16px, env(safe-area-inset-bottom));
    border: 5px solid #FFBF00;
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    background: linear-gradient(90deg, #921D1D, #C10000);
    color: #fff;
    font-family: var(--font-pretendard);
    color-scheme: dark;

    &[hidden] {
        display: none;
    }

    input,
    textarea {
        outline: none;
    }

    button[type]:focus-visible {
        outline: none;
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    &::before,
    &::after {
        content: "";
        position: absolute;
        top: -5px;
        width: 15px;
        height: 15px;
        background: url("/assets/ticket-create-corner.svg") center no-repeat;
        pointer-events: none;
    }

    &::before {
        left: -5px;
    }

    &::after {
        right: -5px;
    }
`;

export const FormHeader = styled.header`
    display: grid;
    gap: 13px;
    padding: 8px 12px 9px;
`;

export const TicketDivider = styled.div`
    position: relative;
    height: 2px;
    overflow: hidden;
    flex-shrink: 0;

    &::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 2px;
        height: 359px;
        background: url("/assets/ticket-create-divider.svg") center no-repeat;
        transform: translate(-50%, -50%) rotate(90deg);
    }
`;

export const FormBody = styled.div`
    display: grid;
    gap: 12px;
    padding: 7px 12px 0;
`;

export const FieldLabel = styled.label`
    display: grid;
    gap: 4px;
`;

export const FieldTitle = styled.span`
    color: #FFBF00;
    font-family: var(--font-hs);
    font-size: 15px;
    line-height: 1.2;
`;

export const compactField = css`
    width: 100%;
    border: 0;
    border-radius: 8px;
    background: #4E4E4E4D;
    color: #fff;
    font: inherit;
    font-size: 12px;
    padding: 3px 8px;

    &:focus-visible {
        background: #FFFFFF26;
    }
`;

export const TextInput = styled.input`
    ${compactField}
    &::placeholder {
        color: #FFFFFF99;
    }
`;

export const FormFooter = styled.footer`
    display: grid;
    gap: 2px;
    margin-top: auto;
    padding: 15px 25px 0;
`;

export const PrimaryButton = styled.button`
    min-height: 27px;
    border: 0;
    border-radius: 8px;
    background: #FFBF00;
    color: #921D1D;
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;

    &:disabled {
        cursor: not-allowed;
    }
`;

export const SecondaryButton = styled.button`
    justify-self: center;
    min-height: 24px;
    padding-inline: 8px;
    border: 0;
    background: transparent;
    color: #FFBF00B3;
    font: inherit;
    font-size: 12px;
    cursor: pointer;
`;
