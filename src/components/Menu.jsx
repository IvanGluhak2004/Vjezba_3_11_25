import React from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'

const Container = styled.div`
 flex: 1;
 background-color: ${({ theme }) => theme.bgLighter};
 height: 100vh;
 color: ${({ theme }) => theme.text};
 padding: 18px;
 font-size: 14px;
 overflow-y: auto;
 position: sticky;
 top: 0;
`;

const Wrapper = styled.div`
 padding: 18px 0;
`;

const Item = styled.div`
 display: flex;
 align-items: center;
 gap: 20px;
 cursor: pointer;
 padding: 8px 12px;
 border-radius: 10px;
 margin-bottom: 5px;

 &:hover {
   background-color: ${({ theme }) => theme.soft};
 }
`;

const StyledLink = styled(Link)`
 text-decoration: none;
 color: inherit;
 display: flex;
 align-items: center;
 gap: 20px;
 width: 100%;
`;

const Hr = styled.hr`
 margin: 15px 0;
 border: 0.5px solid ${({ theme }) => theme.soft};
`;

const Logo = styled.div`
 display: flex;
 align-items: center;
 gap: 5px;
 font-weight: bold;
 margin-bottom: 25px;
 font-size: 20px;
`;

const Login = styled.div`
 padding: 20px;
 border: 1px solid ${({ theme }) => theme.soft};
 border-radius: 5px;
 margin: 15px 0;
 font-size: 12px;
 line-height: 1.4;
`;

const Button = styled.button`
 padding: 8px 15px;
 background-color: transparent;
 border: 1px solid #3ea6ff;
 border-radius: 3px;
 color: #3ea6ff;
 cursor: pointer;
 font-weight: 500;
 margin-top: 10px;
 
 &:hover {
   background-color: #3ea6ff;
   color: white;
 }
`;

const Text = styled.span`
 font-size: 14px;
`;

const Menu = ({ setDarkMode, darkMode }) => {
  return (
    <Container>
      <Logo>
        <span style={{fontSize: '25px', color: '#ff0000'}}>▶</span>
        <span>IvanTube</span>
      </Logo>
      
      <Wrapper>
        <Item>
          <StyledLink to="/">
            <span>🏠</span>
            <Text>Home</Text>
          </StyledLink>
        </Item>
        <Item>
          <StyledLink to="/explore">
            <span>🧭</span>
            <Text>Explore</Text>
          </StyledLink>
        </Item>
        <Item>
          <StyledLink to="/subscriptions">
            <span>📺</span>
            <Text>Subscriptions</Text>
          </StyledLink>
        </Item>
      </Wrapper>
      
      <Hr />
      
      <Wrapper>
        <Item>
          <StyledLink to="/library">
            <span>📚</span>
            <Text>Library</Text>
          </StyledLink>
        </Item>
        <Item>
          <StyledLink to="/history">
            <span>📝</span>
            <Text>History</Text>
          </StyledLink>
        </Item>
        <Item>
          <span>🎵</span>
          <Text>Music</Text>
        </Item>
        <Item>
          <span>🎬</span>
          <Text>Movies</Text>
        </Item>
        <Item>
          <span>🎮</span>
          <Text>Gaming</Text>
        </Item>
        <Item>
          <span>⚽</span>
          <Text>Sports</Text>
        </Item>
        <Item>
          <span>📰</span>
          <Text>News</Text>
        </Item>
        <Item>
          <span>📺</span>
          <Text>Live</Text>
        </Item>
      </Wrapper>
      
      <Hr />
      
      <Login>
        Sign in to like videos, comment, and subscribe.
        <Button>SIGN IN</Button>
      </Login> 
      
      <Hr />
      
      <Wrapper>
        <Item>
          <span>⚙️</span>
          <Text>Settings</Text>
        </Item>
        <Item>
          <span>🚨</span>
          <Text>Report</Text>
        </Item>
        <Item>
          <span>❓</span>
          <Text>Help</Text>
        </Item>
        <Item onClick={() => setDarkMode(!darkMode)}>
          <span>{darkMode ? "☀️" : "🌙"}</span>
          <Text>{darkMode ? "Light Mode" : "Dark Mode"}</Text>
        </Item>
      </Wrapper>
    </Container>
  )
}

export default Menu