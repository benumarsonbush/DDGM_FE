import React from "react";
import styled from "styled-components";
import IncreasingRate_Red from "./IncreasingRate_Red";

export const ItemContainer = styled.div`
  width: 768px;
  height: 360px;

  display: flex;
  gap: 32px;
  align-items: center;
`;

export const ItemImg = styled.div`
    display: flex;
    position: relative;

    img {
        height: 360px;
        width: 360px;
        border-radius: 8px;
        flex-shrink: 0;
        object-fit: cover;
    }
`;

export const ImageOverlay = styled.div`
    position: absolute;
    bottom: 20px;
    right: 20.5px;
    z-index: 10;

    width: 148px;
    height: 44px;
    box-sizing: border-box;
    padding: 12px 16px;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    background: var(--Colors-Red-200, #D5153E);

    color: #FFF;

    /* Btn_s */
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.08px;
`;


export const ItemInfoBox = styled.div`
    display: flex;
    flex-direction: column;
`;

export const ItemInfo = styled.div`
    width: 365px;
    display: flex;
    flex-direction: column;
    margin-bottom: 80px;
    gap: 8px;
`;

export const ItemName = styled.div`
    color: #1A1C1E;
    width: 365px;

    /* Title_large */
    font-family: Pretendard;
    font-size: 28px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%; /* 42px */
    letter-spacing: -0.14px;
`;

export const ItemCost = styled.div`
    display: flex;
    gap: 8px;
    width: 100%;
    align-items: center;
    color: #1A1C1E;
    /* Title_medium */
    font-family: Pretendard;
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%; /* 36px */
    letter-spacing: -0.12px;
`;

export const ItemPerCost = styled.div`
    
    width: 365px;
    color: var(--Colors-Neutral-700, #51555D);
    /* Btn_m */
    font-family: Pretendard;
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.1px;
`;

export const ItemRate = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;

    color: var(--Colors-Neutral-600, #717681);
    /* Detail_l */
    font-family: Pretendard;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%; /* 21.6px */
    letter-spacing: -0.09px;
`;

export const BuyBtn = styled.div`
    width: 221px;
    height: 24px;
    display: flex;
    padding: 16px 24px;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    background: var(--Colors-Primary-400, #01A7FB);
    cursor: pointer;

    color: #FFF;
    /* Btn_m */
    font-family: Pretendard;
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.1px;
`;


function SelectedItem () {
    return (
        <ItemContainer>
            <ItemImg>
                <img
                src={`${process.env.PUBLIC_URL}/images/SelectedItems_SampleImg.png`}
                alt="img"
                />
                <ImageOverlay>소비자원 적발상품</ImageOverlay>
            </ItemImg>
            <ItemInfoBox>
                <ItemInfo>
                    <ItemName>국민 냉동만두</ItemName>
                    <ItemCost>10,000원 
                        <IncreasingRate_Red />
                    </ItemCost>
                    <ItemPerCost>10당 690원
                    </ItemPerCost>
                    <ItemRate>
                        <img
                        src={`${process.env.PUBLIC_URL}/images/sidebar_star.svg`}
                        alt="starrate"
                        />
                        4.7
                    </ItemRate>
                </ItemInfo>
                <BuyBtn>쿠팡에서 최저가로 사러 가기</BuyBtn>
            </ItemInfoBox>
        </ItemContainer>
    );
}

export default SelectedItem;