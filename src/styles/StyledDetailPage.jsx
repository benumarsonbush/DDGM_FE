import styled from "styled-components";

export const Container = styled.div`
  background: var(--Colors-Neutral-100, #F6F7F8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 139px 202px 140px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  padding-top: 80px;
`;

export const Logo = styled.div`
  img {
    width: 138px;
    aspect-ratio: 46/39;
    margin: 0 39px;
  }

  color: #000;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  letter-spacing: 5.12px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const SearchNavBox = styled.div`
  display: flex;
  box-sizing: border-box;
  width: 944px;
  height: 48px;
  padding: 12px 24px;
  align-items: center;
  gap: 24px;
  border-radius: 9999px;
  background: var(--Colors-Neutral-200, #dde2eb);
`;

export const SearchNav = styled.input`
  outline: none;
  border: 0px;
  background: var(--Colors-Neutral-200, #dde2eb);
  width: 944px;
  height: 19px;

  ::placeholder {
    color: var(--Colors-Neutral-800, #3a3c41);
    /* Detail_m */
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.08px;
  }
`;

export const Body = styled.div`
  margin-top: 12px;
  display: flex;
  
`;

export const Contents = styled.div`
  margin-right: 32px;
`;



export const Graph = styled.div`
    width: 768px;
    height: 311px;
    box-sizing: border-box;
    padding: 25px;
    margin: 60px 0;
    border-radius: 8px;
    background: var(--Colors-Neutral-1000, #0A0A0B);
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.00);
`;

export const CommentBox = styled.div`
    .CommentTitle {
        color: #1A1C1E;
        /* Title_medium */
        font-family: Pretendard;
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%; /* 36px */
        letter-spacing: -0.12px;

        margin-bottom: 24px;
    }
`;

export const SideBar = styled.div`
    width: 316px;
    height: 652px;
    display: flex;
    padding: 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    border-radius: 12px;
    background: #FFF;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.00);

    .SideBarTitle {
        color: #1A1C1E;
        /* Title_medium */
        font-family: Pretendard;
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 150%; /* 36px */
        letter-spacing: -0.12px;
        margin-bottom: 12px;
    }
`;

export const SideBarItems = styled.div`
    display: flex;
    width: 292px;
    height: 84px;
    box-sizing: border-box;
    padding: 12px;
    margin-bottom: 16px;
    justify-content: center;
    align-items: center;
    gap: 12px;
`;
