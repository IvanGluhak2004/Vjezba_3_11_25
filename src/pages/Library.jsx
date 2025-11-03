import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
  padding: 20px;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.text};
  margin-bottom: 30px;
  font-size: 24px;
`;

const Section = styled.div`
  margin-bottom: 40px;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.text};
  font-size: 18px;
  margin: 0;
`;

const SeeAllButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.textSoft};
  cursor: pointer;
  font-size: 14px;
  
  &:hover {
    color: ${({ theme }) => theme.text};
  }
`;

const PlaylistGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
`;

const PlaylistCard = styled.div`
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const PlaylistThumbnail = styled.div`
  position: relative;
  width: 100%;
  height: 140px;
  border-radius: 8px;
  overflow: hidden;
`;

const PlaylistImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const PlaylistOverlay = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
`;

const PlaylistInfo = styled.div`
  padding: 12px 0;
`;

const PlaylistTitle = styled.h3`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  font-weight: 500;
  margin: 0 0 4px 0;
  line-height: 1.3;
`;

const PlaylistMeta = styled.p`
  color: ${({ theme }) => theme.textSoft};
  font-size: 13px;
  margin: 0;
`;

const QuickAccessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 8px;
  margin-bottom: 32px;
`;

const QuickAccessItem = styled.div`
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.soft};
  }
`;

const QuickAccessIcon = styled.div`
  width: 24px;
  height: 24px;
  margin-right: 24px;
  font-size: 20px;
`;

const QuickAccessText = styled.span`
  color: ${({ theme }) => theme.text};
  font-size: 14px;
`;

const Library = () => {
  const quickAccessItems = [
    { icon: "📚", text: "Your videos", count: "12 videos" },
    { icon: "⬇️", text: "Downloads", count: "3 videos" },
    { icon: "👍", text: "Liked videos", count: "47 videos" },
    { icon: "🕐", text: "Watch later", count: "23 videos" }
  ];

  const recentPlaylists = [
    {
      id: 1,
      title: "React Learning Path",
      videoCount: "15 videos",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      lastUpdated: "Updated today"
    },
    {
      id: 2,
      title: "JavaScript Advanced Concepts",
      videoCount: "23 videos",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop",
      lastUpdated: "Updated 2 days ago"
    },
    {
      id: 3,
      title: "CSS Tricks & Tips",
      videoCount: "18 videos",
      thumbnail: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=300&h=200&fit=crop",
      lastUpdated: "Updated 1 week ago"
    }
  ];

  const createdPlaylists = [
    {
      id: 4,
      title: "Programming Tutorials Collection",
      videoCount: "42 videos",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop",
      lastUpdated: "Updated 3 days ago"
    },
    {
      id: 5,
      title: "Web Development Resources",
      videoCount: "28 videos",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=200&fit=crop",
      lastUpdated: "Updated 1 week ago"
    }
  ];

  return (
    <Container>
      <Title>📚 Library</Title>
      
      <QuickAccessGrid>
        {quickAccessItems.map((item, index) => (
          <QuickAccessItem key={index}>
            <QuickAccessIcon>{item.icon}</QuickAccessIcon>
            <div>
              <QuickAccessText>{item.text}</QuickAccessText>
            </div>
          </QuickAccessItem>
        ))}
      </QuickAccessGrid>

      <Section>
        <SectionHeader>
          <SectionTitle>Recently created</SectionTitle>
          <SeeAllButton>See all</SeeAllButton>
        </SectionHeader>
        <PlaylistGrid>
          {recentPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id}>
              <PlaylistThumbnail>
                <PlaylistImage src={playlist.thumbnail} alt={playlist.title} />
                <PlaylistOverlay>{playlist.videoCount}</PlaylistOverlay>
              </PlaylistThumbnail>
              <PlaylistInfo>
                <PlaylistTitle>{playlist.title}</PlaylistTitle>
                <PlaylistMeta>{playlist.lastUpdated}</PlaylistMeta>
              </PlaylistInfo>
            </PlaylistCard>
          ))}
        </PlaylistGrid>
      </Section>

      <Section>
        <SectionHeader>
          <SectionTitle>Created playlists</SectionTitle>
          <SeeAllButton>See all</SeeAllButton>
        </SectionHeader>
        <PlaylistGrid>
          {createdPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id}>
              <PlaylistThumbnail>
                <PlaylistImage src={playlist.thumbnail} alt={playlist.title} />
                <PlaylistOverlay>{playlist.videoCount}</PlaylistOverlay>
              </PlaylistThumbnail>
              <PlaylistInfo>
                <PlaylistTitle>{playlist.title}</PlaylistTitle>
                <PlaylistMeta>{playlist.lastUpdated}</PlaylistMeta>
              </PlaylistInfo>
            </PlaylistCard>
          ))}
        </PlaylistGrid>
      </Section>
    </Container>
  )
}

export default Library