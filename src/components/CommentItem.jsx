import React from "react";
import styled from "styled-components";
import StarRating from "./StarRating";

const ItemContainer = styled.div`
    width: 726px;
    height: 64px;
    display: flex;
    margin-bottom: 16px;
    padding: 21px;
    border: 12px;
    align-items: flex-start;
    gap: 16px;
    align-self: stretch;
    border-radius: 12px;
    background: #FFF;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.00);
`;

const ItemInfo = styled.div`
    display: flex;
    width: 651.328px;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
`;

const Name = styled.div`
    color: #1A1C1E;
    width: 649px;
    /* Btn_s */
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.08px;
    display: flex;
    justify-content: space-between;
`;

const CommentContent = styled.div`
    color: var(--Colors-Neutral-700, #51555D);

    /* Body_m */
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.08px;
`;

const Time = styled.div`
    color: var(--Colors-Neutral-600, #717681);

    /* Detail_s */
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%; /* 16.8px */
    letter-spacing: -0.07px;
`;

function CommentItem() {
    return (
        <ItemContainer>
            <img
            src={`${process.env.PUBLIC_URL}/images/profilepic.svg`}
            alt="logo"
            />
            <ItemInfo>
                <Name>이름
                    <StarRating score={3}/>
                </Name>
                <CommentContent>내용</CommentContent>
                <Time>시간 전</Time>
            </ItemInfo>
        </ItemContainer>
    );
}

export default CommentItem;