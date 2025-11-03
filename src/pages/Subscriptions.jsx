import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
  padding: 20px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  margin-bottom: 20px;
  font-size: 24px;
`;

const ChannelsSection = styled.div`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.text};
  font-size: 18px;
  margin-bottom: 16px;
`;

const ChannelsList = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 10px;
`;

const ChannelCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 120px;
  cursor: pointer;
  padding: 12px;
  border-radius: 8px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const ChannelAvatar = styled.img`
  width: 68px;
  height: 68px;
  border-radius: 50%;
  margin-bottom: 8px;
  object-fit: cover;
`;

const ChannelName = styled.p`
  color: ${({ theme }) => theme.text};
  font-size: 12px;
  text-align: center;
  margin: 0;
  font-weight: 500;
`;

const VideosGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
`;

const VideoCard = styled.div`
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const VideoThumbnail = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
`;

const VideoDetails = styled.div`
  display: flex;
  margin-top: 12px;
  gap: 12px;
`;

const VideoChannelAvatar = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
`;

const VideoInfo = styled.div`
  flex: 1;
`;

const VideoTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 4px 0;
  line-height: 1.3;
`;

const VideoChannel = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0 0 4px 0;
`;

const VideoStats = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0;
`;

const Subscriptions = () => {
  const subscribedChannels = [
    {
      id: 1,
      name: "Programming with Mosh",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "freeCodeCamp",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Tech With Tim",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Web Dev Simplified",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Vue Mastery",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b672?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const latestVideos = [
    {
      id: 1,
      title: "New React 18 Features You Need to Know",
      channel: "Programming with Mosh",
      views: "234K views",
      time: "2 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
      channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      title: "Full Stack Web Development Course - Complete Guide",
      channel: "freeCodeCamp",
      views: "1.2M views",
      time: "1 day ago",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
      channelAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      title: "Python Automation Scripts Every Developer Needs",
      channel: "Tech With Tim",
      views: "456K views",
      time: "3 days ago",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop",
      channelAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      title: "CSS Grid vs Flexbox - When to Use Which?",
      channel: "Web Dev Simplified",
      views: "328K views",
      time: "5 days ago",
      thumbnail: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop",
      channelAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <Container>
      <Title>📺 Subscriptions</Title>
      
      <ChannelsSection>
        <SectionTitle>Today</SectionTitle>
        <ChannelsList>
          {subscribedChannels.map((channel) => (
            <ChannelCard key={channel.id}>
              <ChannelAvatar src={channel.avatar} alt={channel.name} />
              <ChannelName>{channel.name}</ChannelName>
            </ChannelCard>
          ))}
        </ChannelsList>
      </ChannelsSection>

      <SectionTitle>Latest videos</SectionTitle>
      <VideosGrid>
        {latestVideos.map((video) => (
          <VideoCard key={video.id}>
            <VideoThumbnail src={video.thumbnail} alt={video.title} />
            <VideoDetails>
              <VideoChannelAvatar src={video.channelAvatar} alt={video.channel} />
              <VideoInfo>
                <VideoTitle>{video.title}</VideoTitle>
                <VideoChannel>{video.channel}</VideoChannel>
                <VideoStats>{video.views} • {video.time}</VideoStats>
              </VideoInfo>
            </VideoDetails>
          </VideoCard>
        ))}
      </VideosGrid>
    </Container>
  )
}

export default Subscriptions