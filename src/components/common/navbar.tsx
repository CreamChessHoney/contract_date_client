'use client'
import styled from "@emotion/styled";

import HomeIcon from "@/components/icons/home";
import ProfileIcon from "@/components/icons/profile";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();
    const router = useRouter();
    return (
        <Container>
            <Item onClick={() => router.push("/")}>
                <HomeIcon fill={pathname === "/" ? "#FFBF00" : "#FFFFFF"} width="22" height="22" fillOpacity={pathname === "/" ? 1 : 0.55} />
                <Text_h pathname={pathname}>홈</Text_h>
            </Item>
            <Item onClick={() => router.push("/profile")}>
                <ProfileIcon fill={pathname === "/profile" ? "#FFBF00" : "#FFFFFF"} width="22" height="22" fillOpacity={pathname === "/profile" ? 1 : 0.55} />
                <Text_m pathname={pathname}>MY</Text_m>
            </Item>
        </Container>
    )
}

export default Navbar;

const Container = styled.div`
    position: fixed;
    z-index: 4;
    bottom : 2%;
    max-width: 300px;
    width: 100%;
    max-height: 56px;
    height: 100%;
    border-radius: 32px;
    border: 1px solid rgba(255, 255, 255, 0.10);
    background: rgba(22, 23, 28, 0.94);
    box-shadow: 0 14px 36px 0 rgba(0, 0, 0, 0.50);
    backdrop-filter: blur(12px);

    display: inline-flex;
    padding: 13px 102.5px;
    justify-content: space-between;
    align-items: center;
`

const Item = styled.div`
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
`

const Text_h = styled.p`${({ pathname }: { pathname: string }) => `
    color: ${pathname === "/" ? "#FFBF00" : "#FFFFFF"};
    opacity : ${pathname === "/" ? 1 : 0.55};
    font-family: Pretendard;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
`}`

const Text_m = styled.p`${({ pathname }: { pathname: string }) => `
    color: ${pathname === "/profile" ? "#FFBF00" : "#FFFFFF"};
    opacity : ${pathname === "/profile" ? 1 : 0.55};
    font-family: Pretendard;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
`}`