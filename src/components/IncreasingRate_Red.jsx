import React from "react";
import styled from "styled-components";

export const Container = styled.div`
  display: flex;
    width: 42px;
    height: 4px;
    padding: 10px 5px;
    justify-content: center;
    align-items: center;
    gap: 4px;

  border-radius: 2px;
  background: var(--Colors-Red-200, #D5153E);

  .Rate {
    width: 16px;
  }
`;

export const Rate = styled.div`
  color: var(--Colors-Neutral-100, #F6F7F8);
    /* Tag_m */
    font-family: Pretendard;
    font-size: 13px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 15.6px */
`;

function IncreasingRate_Red() {
  return (
    <Container>
      <img className="Rate" src={`${process.env.PUBLIC_URL}/images/increase.svg`} alt="rate" />
      <Rate>0%</Rate>
    </Container>
  );
}

export default IncreasingRate_Red;
