"use client";

import styled from "@emotion/styled";

const Card = styled.div`
  padding: 1.5rem;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  background: #fafafa;
  text-align: center;
`;

const Title = styled.h2`
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
`;

const Button = styled.button`
  margin-top: 0.75rem;
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 8px;
  background: #0070f3;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #005ad1;
  }
`;

export default function EmotionDemo() {
  return (
    <Card>
      <Title>Emotion styled 동작 확인 ✅</Title>
      <p>이 컴포넌트는 @emotion/styled로 만든 예시예요.</p>
      <Button>버튼</Button>
    </Card>
  );
}
