'use client'
import styled from "@emotion/styled";

import HomeIcon from "@/components/icons/home";
import ProfileIcon from "@/components/icons/profile";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();
    return (
        <Container aria-label="주요 메뉴">
            <Item href="/" aria-current={pathname === "/" ? "page" : undefined}>
                <HomeIcon aria-hidden="true" />
                홈
            </Item>
            <Item href="/profile" aria-current={pathname === "/profile" ? "page" : undefined}>
                <ProfileIcon aria-hidden="true" />
                MY
            </Item>
        </Container>
    )
}

export default Navbar;

const Container = styled.nav`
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

const Item = styled(Link)`
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: rgba(255, 255, 255, 0.55);
    &[aria-current="page"] { color: #FFBF00; }
    &:focus-visible { outline: 2px solid white; outline-offset: 3px; }
    font-family: var(--font-pretendard);
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
`
