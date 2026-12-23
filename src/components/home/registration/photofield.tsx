import styled from "@emotion/styled";
import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import usePhotoPreview from "@/hooks/usePhotoPreview";
import { FieldTitle } from "./formstyles";

export default function TicketPhotoField({ onSelect }: { onSelect: (file: File) => void }) {
    const { previewUrl, previewPhoto } = usePhotoPreview();
    const [photoError, setPhotoError] = useState(false);

    function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
        const file = event.currentTarget.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            event.currentTarget.value = "";
            setPhotoError(true);
            return;
        }
        previewPhoto(file);
        onSelect(file);
        setPhotoError(false);
    }

    return (
        <PhotoField>
            <FieldTitle>활동에 필요한 번들 사진을 업로드해주세요</FieldTitle>
            <PhotoBox>
                {previewUrl ? (
                    <Image src={previewUrl} alt="선택한 사진 미리보기" unoptimized fill sizes="330px" />
                ) : "탭하여 이미지 업로드"}
                <PhotoInput aria-label="티켓 사진 선택" type="file" accept="image/*" onChange={handlePhoto} />
            </PhotoBox>
            {photoError && <span role="alert">이미지 파일을 선택해주세요.</span>}
        </PhotoField>
    );
}

const PhotoField = styled.div`
    display: grid;
    gap: 4px;
    margin-top: 12px;
    font-size: 12px;
`;

const PhotoBox = styled.label`
    position: relative;
    display: grid;
    place-items: center;
    height: 71px;
    overflow: hidden;
    border-radius: 8px;
    background: #4E4E4E4D;
    color: #FFFFFF99;
    font-size: 10px;

    img {
        object-fit: cover;
    }

    &:has(input:focus-visible) {
        filter: brightness(1.2);
    }
`;

const PhotoInput = styled.input`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
`;
