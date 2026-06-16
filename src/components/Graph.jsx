import React from "react";
import styled from "styled-components";

export const GraphContainer = styled.div`
  width: 768px;
  height: 311px;
  box-sizing: border-box;
  padding: 25px;
  margin: 60px 0;
  border-radius: 8px;
  background: var(--Colors-Neutral-1000, #0a0a0b);
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0);
`;

function Graph() {
  return <GraphContainer></GraphContainer>;
}

export default Graph;
