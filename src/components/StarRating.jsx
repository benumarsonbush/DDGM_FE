import React from "react";
import styled from "styled-components";

const RatingContainer = styled.div`
    display: flex;
    align-items: center;
`;

const StarImg = styled.img`
    width: 20px;
    height: 20px;
`;

function StarRating({score=0}) {
    const starsArray = [...Array(5).keys()];

    return (
        <RatingContainer>
            {starsArray.map((index)=> {
                const starImageUrl = index < score ? '../images/fullstar.svg' : '../images/star.svg';
                
                return (
                    <StarImg 
                        key={index}
                        src={starImageUrl}
                    />
                )
            })}
        </RatingContainer>
    )
}

export default StarRating;