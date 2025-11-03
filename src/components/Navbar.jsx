import React, { useState } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  background-color: ${({ theme }) => theme.bgLighter};
  color: ${({ theme }) => theme.text};
  padding: 0 20px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.soft};
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Start = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  
  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
`;

const Center = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  max-width: 640px;
  margin: 0 40px;
`;

const Search = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

const Input = styled.input`
  border: 1px solid ${({ theme }) => theme.soft};
  border-radius: 40px 0 0 40px;
  background-color: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text};
  outline: none;
  padding: 8px 16px;
  font-size: 16px;
  width: 100%;
  height: 40px;
  
  &::placeholder {
    color: ${({ theme }) => theme.textSoft};
  }
  
  &:focus {
    border: 1px solid #1c62b9;
  }
`;

const Button = styled.button`
  padding: 0 20px;
  background-color: ${({ theme }) => theme.soft};
  border: 1px solid ${({ theme }) => theme.soft};
  border-left: none;
  border-radius: 0 40px 40px 0;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 40px;
  min-width: 64px;
  justify-content: center;
  
  &:hover {
    background-color: ${({ theme }) => theme.bg};
  }
`;

const MicButton = styled.button`
  background-color: ${({ theme }) => theme.soft};
  border: none;
  border-radius: 50%;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  padding: 8px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
  
  &:hover {
    background-color: ${({ theme }) => theme.bg};
  }
`;

const End = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  font-size: 20px;
  
  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const User = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  cursor: pointer;
`;

const Avatar = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #999;
`;

const Navbar = () => {
  const [q, setQ] = useState("");

  return (
    <Container>
      <Start>
        <MenuButton>
          ☰
        </MenuButton>
        <Logo>
          <span style={{fontSize: '20px', color: '#ff0000'}}>▶</span>
          <span>IvanTube</span>
        </Logo>
      </Start>
      
      <Center>
        <Search>
          <Input 
            placeholder="Search" 
            onChange={(e) => setQ(e.target.value)}
            value={q}
          />
          <Button>
            🔍
          </Button>
        </Search>
        <MicButton>
          🎤
        </MicButton>
      </Center>
      
      <End>
        <IconButton>📹</IconButton>
        <IconButton>�</IconButton>
        <User>
          <Avatar src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" />
        </User>
      </End>
    </Container>
  )
}

export default Navbar