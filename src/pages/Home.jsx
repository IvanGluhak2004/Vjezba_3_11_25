import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px;
`;

const VideoCard = styled.div`
  width: 360px;
  margin-bottom: 45px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
`;

const Image = styled.img`
  width: 100%;
  height: 202px;
  background-color: #999;
  border-radius: 10px;
  object-fit: cover;
`;

const Details = styled.div`
  display: flex;
  margin-top: 16px;
  gap: 12px;
`;

const ChannelImage = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #999;
  object-fit: cover;
`;

const Texts = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.h1`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin: 0;
  line-height: 1.3;
`;

const ChannelName = styled.h2`
  font-size: 14px;
  color: ${({ theme }) => theme.textSoft};
  margin: 9px 0px;
  font-weight: 400;
`;

const Info = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.textSoft};
`;

const Home = () => {
  const videos = [
    {
      id: 1,
      title: "React Tutorial for Beginners - Complete Course in 2024",
      channel: "Programming with Mosh",
      views: "2.1M views",
      time: "2 days ago",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      title: "JavaScript ES6 Features Every Developer Should Know",
      channel: "Tech With Tim",
      views: "856K views",
      time: "1 week ago",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      title: "Build a Full Stack App with React, Node.js and MongoDB",
      channel: "freeCodeCamp",
      views: "1.8M views",
      time: "3 weeks ago",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      title: "CSS Grid Layout Complete Guide - Responsive Design",
      channel: "Web Dev Simplified",
      views: "743K views",
      time: "5 days ago",
      thumbnail: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      title: "Python Machine Learning Tutorial - Data Science Course",
      channel: "Python Tutorials",
      views: "1.2M views",
      time: "1 month ago",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 6,
      title: "Vue.js 3 Composition API - Modern Web Development",
      channel: "Vue Mastery",
      views: "654K views",
      time: "2 weeks ago",
      thumbnail: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=400&h=300&fit=crop",
      channelImage: "https://images.unsplash.com/photo-1494790108755-2616b612b672?w=100&h=100&fit=crop&crop=face"
    }
  ];

  return (
    <Container>
      {videos.map((video) => (
        <VideoCard key={video.id}>
          <Image src={video.thumbnail} alt={video.title} />
          <Details>
            <ChannelImage src={video.channelImage} alt={video.channel} />
            <Texts>
              <Title>{video.title}</Title>
              <ChannelName>{video.channel}</ChannelName>
              <Info>{video.views} • {video.time}</Info>
            </Texts>
          </Details>
        </VideoCard>
      ))}
    </Container>
  )
}

export default Home