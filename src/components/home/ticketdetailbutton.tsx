import styled from "@emotion/styled";
import Image from "next/image";
import { useState } from "react";
import type { TicketEntry } from "@/domain/tickets/ticket";
import usePhotoPreview from "@/hooks/usePhotoPreview";
import Modal from "../common/modal";

export default function TicketDetailButton({ ticket }: { ticket: TicketEntry }) {
    const [isOpen, setIsOpen] = useState(false);
    const { previewUrl, previewPhoto } = usePhotoPreview();
    const image = previewUrl ? { src: previewUrl, alt: `${ticket.place} 티켓 사진` } : ticket.image;

    function openDetails() {
        previewPhoto(ticket.photo);
        setIsOpen(true);
    }

    function closeDetails() {
        setIsOpen(false);
        previewPhoto(null);
    }

    return (
        <>
            <button type="button" aria-haspopup="dialog" onClick={openDetails}>상세정보</button>
            {isOpen && (
                <Modal
                    options={{
                        title: `${ticket.place} 상세정보`,
                        hideTitle: true,
                        showCloseButton: true,
                        content: image && (
                            <DetailMedia>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    unoptimized={Boolean(previewUrl)}
                                    fill
                                    sizes="(max-width: 392px) 80vw, 306px"
                                />
                            </DetailMedia>
                        ),
                        description: ticket.des,
                    }}
                    onClose={closeDetails}
                />
            )}
        </>
    );
}

const DetailMedia = styled.div`
    position: relative;
    aspect-ratio: 308 / 150;

    img {
        object-fit: cover;
    }
`;
