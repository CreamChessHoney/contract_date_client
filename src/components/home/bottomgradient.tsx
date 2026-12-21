"use client";
import styled from "@emotion/styled";

const Bottomgradient = () => {
    return (
        <LinearGradient>
        </LinearGradient>
    )
}

export default Bottomgradient;

const LinearGradient = styled.div`
    position: absolute;
    z-index: 3;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50px;
    background: linear-gradient(0deg, #000000 0%, rgba(0, 0, 0, 0) 100%);
`
