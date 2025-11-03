import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
  padding: 20px;
  max-width: 1200px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  font-size: 24px;
  margin: 0;
`;

const Controls = styled.div`
  display: flex;
  gap: 16px;
`;

const Button = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.soft};
  color: ${({ theme }) => theme.text};
  padding: 8px 16px;
  border-radius: 18px;
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const SearchBox = styled.input`
  background-color: ${({ theme }) => theme.bg};
  border: 1px solid ${({ theme }) => theme.soft};
  color: ${({ theme }) => theme.text};
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 14px;
  width: 300px;
  
  &::placeholder {
    color: ${({ theme }) => theme.textSoft};
  }
  
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.text};
  }
`;

const VideoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const VideoItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const VideoThumbnail = styled.img`
  width: 168px;
  height: 94px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`;

const VideoContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const VideoInfo = styled.div``;

const VideoTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 16px;
  font-weight: 400;
  margin: 0 0 4px 0;
  line-height: 1.3;
`;

const VideoMeta = styled.div`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin-bottom: 8px;
`;

const VideoDescription = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const VideoActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.textSoft};
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  
  &:hover {
    background-color: ${({ theme }) => theme.soft};
    color: ${({ theme }) => theme.text};
  }
`;

const WatchTime = styled.span`
  color: ${({ theme }) => theme.textSoft};
  font-size: 12px;
  margin-right: 16px;
`;

const History = () => {
  const historyVideos = [
    {
      id: 1,
      title: "Complete React Tutorial for Beginners - Learn React in 2024",
      channel: "Programming with Mosh",
      views: "2.1M views",
      uploadTime: "2 months ago",
      watchTime: "Watched 2 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      description: "Learn React from scratch in this comprehensive tutorial. Perfect for beginners who want to master modern web development."
    },
    {
      id: 2,
      title: "JavaScript ES6+ Features Every Developer Should Know",
      channel: "Tech With Tim",
      views: "856K views",
      uploadTime: "3 weeks ago",
      watchTime: "Watched yesterday",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop",
      description: "Explore the most important ES6+ features including arrow functions, destructuring, modules, and more."
    },
    {
      id: 3,
      title: "Build a Full Stack MERN Application from Scratch",
      channel: "freeCodeCamp",
      views: "1.8M views",
      uploadTime: "1 month ago",
      watchTime: "Watched 3 days ago",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop",
      description: "Complete MERN stack tutorial covering MongoDB, Express.js, React, and Node.js with real-world project examples."
    },
    {
      id: 4,
      title: "CSS Grid Layout Complete Guide - Responsive Web Design",
      channel: "Web Dev Simplified",
      views: "743K views",
      uploadTime: "2 weeks ago",
      watchTime: "Watched 1 week ago",
      thumbnail: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=300&h=200&fit=crop",
      description: "Master CSS Grid with this comprehensive guide covering all properties and real-world responsive design examples."
    },
    {
      id: 5,
      title: "Python Machine Learning Tutorial - Complete Data Science Course",
      channel: "Python Tutorials",
      views: "1.2M views",
      uploadTime: "6 weeks ago",
      watchTime: "Watched 2 weeks ago",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop",
      description: "Learn machine learning with Python from basics to advanced topics including scikit-learn, pandas, and matplotlib."
    }
  ];

  return (
    <Container>
      <Header>
        <Title>📝 Watch history</Title>
        <Controls>
          <SearchBox placeholder="Search watch history" />
          <Button>🗑️ Clear all watch history</Button>
          <Button>⏸️ Pause watch history</Button>
        </Controls>
      </Header>

      <VideoList>
        {historyVideos.map((video) => (
          <VideoItem key={video.id}>
            <VideoThumbnail src={video.thumbnail} alt={video.title} />
            <VideoContent>
              <VideoInfo>
                <VideoTitle>{video.title}</VideoTitle>
                <VideoMeta>
                  {video.channel} • {video.views} • {video.uploadTime}
                </VideoMeta>
                <VideoDescription>{video.description}</VideoDescription>
              </VideoInfo>
            </VideoContent>
            <VideoActions>
              <WatchTime>{video.watchTime}</WatchTime>
              <ActionButton title="Remove from history">🗑️</ActionButton>
            </VideoActions>
          </VideoItem>
        ))}
      </VideoList>
    </Container>
  )
}

export default History