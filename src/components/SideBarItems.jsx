import React from "react";
import styled from "styled-components";
import IncreasingRate from "./IncreasingRate";

export const ContainerBox = styled.div`
    display: flex;
    width: 292px;
    height: 84px;
    padding: 12px;
    justify-content: center;
    align-items: center;
    gap: 12px;

    img {
        width: 84px;
        height: 84px;
        flex-shrink: 0;
        aspect-ratio: 1/1;
        border-radius: 6px;
        background: url(<path-to-image>) lightgray 50% / cover no-repeat, #ECEDEF;
    }
`;

export const InfoRateBox = styled.div`
    box-sizing: border-box;
    width: 196px;
    display: flex;
    justify-content: space-between;
`;

export const InfoBox = styled.div`
    display: flex;
    flex-direction: column;
`;

export const ItemName = styled.div`
    color: var(--Colors-Neutral-800, #3A3C41);
    margin-bottom: 4px;

    /* Btn_xs */
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 16.8px */
    letter-spacing: -0.07px;
`;

export const ItemCost = styled.div`
    color: var(--Colors-Neutral-900, #222326);
    margin-bottom: 4px;

    /* Title_xs */
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.08px;
`;

export const ItemPerCost = styled.div`
    color: var(--Colors-Neutral-700, #51555D);
    margin-bottom: 4px;

    /* Body_s */
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 16.8px */
    letter-spacing: -0.07px;
`;

export const ItemRate = styled.div`
    display: flex;
    align-items: center;
    gap: 4px;

    img {
        width: 14px;
        height: 14px;
        aspect-ratio: 1/1;
    }

    color: var(--Colors-Neutral-600, #717681);

    /* Detail_xs */
    font-family: Pretendard;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%; /* 14.4px */
    letter-spacing: -0.06px;
`;

export const PercentRate = styled.div`

`;

function SideBarItems () {
    return (
        <ContainerBox>
            <img
            src={`${process.env.PUBLIC_URL}/images/item_sample.svg`}
            alt="logo"
            />
            <InfoRateBox>
                <InfoBox>
                    <ItemName>국민냉동만두 10개입</ItemName>
                    <ItemCost>10,000원</ItemCost>
                    <ItemPerCost>10g당 690원</ItemPerCost>
                    <ItemRate>
                        <img
                        src={`${process.env.PUBLIC_URL}/images/sidebar_star.svg`}
                        alt="rate"
                        />
                        4.7
                    </ItemRate>
                </InfoBox>
                <IncreasingRate />
            </InfoRateBox>
        </ContainerBox>
    );
}

export default SideBarItems 