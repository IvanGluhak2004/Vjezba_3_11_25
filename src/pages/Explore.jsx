import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
  padding: 20px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  margin-bottom: 20px;
`;

const CategoryTabs = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  overflow-x: auto;
`;

const Tab = styled.div`
  padding: 8px 12px;
  background-color: ${({ theme, active }) => active ? theme.text : theme.soft};
  color: ${({ theme, active }) => active ? theme.bg : theme.text};
  border-radius: 32px;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.textSoft};
  }
`;

const VideoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
`;

const VideoCard = styled.div`
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.02);
  }
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 169px;
  object-fit: cover;
  border-radius: 12px;
`;

const VideoInfo = styled.div`
  padding: 12px 0;
`;

const VideoTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 4px 0;
  line-height: 1.3;
`;

const ChannelName = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0 0 4px 0;
`;

const VideoStats = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0;
`;

const Explore = () => {
  const categories = ['All', 'Music', 'Gaming', 'News', 'Sports', 'Learning', 'Fashion', 'Technology'];
  
  const trendingVideos = [
    {
      id: 1,
      title: "🔥 Trending: Top 10 Programming Languages in 2024",
      channel: "Tech Trends",
      views: "5.2M views",
      time: "12 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Breaking: AI Revolution Changes Everything",
      channel: "Future Tech",
      views: "3.8M views",
      time: "8 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "🎵 Top Music Hits This Week",
      channel: "Music Central",
      views: "12M views",
      time: "1 day ago",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "🎮 Gaming: New Console Release Review",
      channel: "Game Reviews",
      views: "2.1M views",
      time: "6 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      title: "📰 World News: Latest Updates",
      channel: "Global News",
      views: "8.5M views",
      time: "3 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      title: "⚽ Sports Highlights: Championship Finals",
      channel: "Sports Network",
      views: "15M views",
      time: "5 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop"
    }
  ];

  return (
    <Container>
      <Title>🔥 Trending</Title>
      
      <CategoryTabs>
        {categories.map((category, index) => (
          <Tab key={category} active={index === 0}>
            {category}
          </Tab>
        ))}
      </CategoryTabs>

      <VideoGrid>
        {trendingVideos.map((video) => (
          <VideoCard key={video.id}>
            <Thumbnail src={video.thumbnail} alt={video.title} />
            <VideoInfo>
              <VideoTitle>{video.title}</VideoTitle>
              <ChannelName>{video.channel}</ChannelName>
              <VideoStats>{video.views} • {video.time}</VideoStats>
            </VideoInfo>
          </VideoCard>
        ))}
      </VideoGrid>
    </Container>
  )
}

export default Explore