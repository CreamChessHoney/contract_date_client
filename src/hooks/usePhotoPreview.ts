import { useEffect, useRef, useState } from "react";

export default function usePhotoPreview() {
    const currentUrl = useRef<string | undefined>(undefined);
    const [previewUrl, setPreviewUrl] = useState<string>();

    useEffect(() => () => {
        if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
    }, []);

    function previewPhoto(photo?: Blob | null) {
        const url = photo ? URL.createObjectURL(photo) : undefined;
        if (currentUrl.current) URL.revokeObjectURL(currentUrl.current);
        currentUrl.current = url;
        setPreviewUrl(url);
    }

    return { previewUrl, previewPhoto };
}
