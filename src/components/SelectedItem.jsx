import React from "react";
import styled from "styled-components";

export const ItemContainer = styled.div`
  width: 768px;
  height: 360px;
  background-color: gray;
`;

function SelectedItem () {
    return (
        <ItemContainer></ItemContainer>
    );
}

export default SelectedItem;