import React from "react";
import { useState, useEffect, useRef } from "react";
import styled from "styled-components";

export const GraphContainer = styled.div`
  width: 718px;
  height: 311px;
  padding: 25px;
  margin: 60px 0;
  border-radius: 8px;
  background: var(--Colors-Neutral-1000, #0a0a0b);
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0);
`;

export const GraphTitle = styled.div`
  width: 718px;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  font-family: Pretendard;
  font-size: 24px;
  font-weight: 700;
  line-height: 150%;
  letter-spacing: -0.12px;
`;

export const GraphSelectList = styled.div`
  display: flex;
  gap: 20px;
  padding: 3px 10px;
  justify-content: center;
  align-items: center;
  position: relative; 
  color: var(--Colors-Neutral-300, #CBD1DC);
  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const GraphSelect = styled.div`
  padding: 3px 10px;
  border-radius: 20px;
  cursor: pointer; 
  transition: color 0.2s ease;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  color: ${({ active }) => (active ? "#000" : "#CBD1DC")};
  z-index: 1;
  white-space: nowrap;
`;

export const GraphSlider = styled.div`
  position: absolute; 
  top: 3px;
  height: calc(100% - 6px); 
  border-radius: 9999px;
  background: var(--Colors-Neutral-100, #F6F7F8);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const GraphContent = styled.div`
  width: 705.328px;
  height: 254px;
  margin-top: 20px;
  background: #1a1a1a;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
`;

function Graph() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });
  const btnRefs = useRef([]);

  useEffect(() => {
    const currentBtn = btnRefs.current[activeIndex];
    if (currentBtn) {
      const parentOffset = currentBtn.parentElement.getBoundingClientRect().left;
      const btnRect = currentBtn.getBoundingClientRect();
      setSliderStyle({
        left: btnRect.left - parentOffset,
        width: btnRect.width,
      });
    }
  }, [activeIndex]);

  return (
    <GraphContainer>
      <GraphTitle>
        그래프
        <GraphSelectList>
          <GraphSlider style={sliderStyle} />
            {["3개월", "6개월", "12개월"].map((label, idx) => (
                <GraphSelect
                    key={label}
                    ref={(el) => (btnRefs.current[idx] = el)}
                    active={activeIndex === idx}
                    onClick={() => setActiveIndex(idx)}
                    >{label}</GraphSelect>
            ))}
        </GraphSelectList>
      </GraphTitle>

      <GraphContent>
        {activeIndex === 0 && "3개월 데이터"}
        {activeIndex === 1 && "6개월 데이터"}
        {activeIndex === 2 && "12개월 데이터"}
      </GraphContent>
    </GraphContainer>
  );
}

export default Graph;