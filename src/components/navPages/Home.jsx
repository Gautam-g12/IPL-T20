import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Home = () => {
  // Featured matches data
  const featuredMatches = [
    {
      id: 1,
      date: "May 28, 2025",
      time: "19:30 IST",
      team1: "Gujarat Titans",
      team2: "Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      matchType: "Final"
    },
    {
      id: 2,
      date: "May 26, 2025",
      time: "19:30 IST",
      team1: "Rajasthan Royals",
      team2: "Lucknow Super Giants",
      venue: "Narendra Modi Stadium, Ahmedabad",
      matchType: "Qualifier 2"
    },
    {
      id: 3,
      date: "May 24, 2025",
      time: "19:30 IST",
      team1: "Lucknow Super Giants",
      team2: "Royal Challengers Bangalore",
      venue: "MA Chidambaram Stadium, Chennai",
      matchType: "Eliminator"
    }
  ];

  // Top teams data
  const topTeams = [
    {
      id: 1,
      position: 1,
      name: "Gujarat Titans",
      shortName: "GT",
      color: "#1B2133",
      points: 20,
      nrr: "+0.316"
    },
    {
      id: 2,
      position: 2,
      name: "Rajasthan Royals",
      shortName: "RR",
      color: "#EA1A85",
      points: 18,
      nrr: "+0.298"
    },
    {
      id: 3,
        position: 3,
      name: "Lucknow Super Giants",
      shortName: "LSG",
      color: "#D71920",
      points: 18,
      nrr: "+0.251"
    },
    {
      id: 4,
        position: 4,
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      color: "#EC1C24",
      points: 16,
      nrr: "+0.193"
    }
  ];

  // News data
  const newsItems = [
    {
      id: 1,
      title: "Gujarat Titans Crowned IPL 2025 Champions",
      excerpt: "Gujarat Titans defeated Rajasthan Royals by 5 wickets in a thrilling final to lift their second IPL trophy.",
      date: "May 29, 2025",
      image: "https://i.imgur.com/gt-trophy.jpg"
    },
    {
      id: 2,
      title: "Record-Breaking Season for Virat Kohli",
      excerpt: "Royal Challengers Bangalore star batsman Virat Kohli became the first player to score 8000 runs in IPL history.",
      date: "May 27, 2025",
      image: "https://i.imgur.com/kohli-record.jpg"
    },
    {
      id: 3,
      title: "Playoff Race Goes Down to the Wire",
      excerpt: "The final playoff spot was decided on the last day of the league stage with Delhi Capitals edging out Punjab Kings.",
      date: "May 20, 2025",
      image: "https://i.imgur.com/playoff-race.jpg"
    }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Welcome to IPL 2025</HeroTitle>
          <HeroSubtitle>The Biggest Cricket Carnival is Here</HeroSubtitle>
          <HeroDescription>
            Experience the thrill, excitement, and passion of the Indian Premier League. 
            Get all the latest news, scores, schedules, and more.
          </HeroDescription>
          <HeroButtons>
            <PrimaryButton as={Link} to="/schedule">View Schedule</PrimaryButton>
            <SecondaryButton as={Link} to="/tickets">Book Tickets</SecondaryButton>
          </HeroButtons>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Featured Matches</SectionTitle>
        <FeaturedMatches>
          {featuredMatches.map(match => (
            <MatchCard key={match.id}>
              <MatchType>{match.matchType}</MatchType>
              <MatchDate>{match.date} | {match.time}</MatchDate>
              <MatchVenue>{match.venue}</MatchVenue>
              <MatchTeams>
                <TeamInMatch>{match.team1}</TeamInMatch>
                <VS>VS</VS>
                <TeamInMatch>{match.team2}</TeamInMatch>
              </MatchTeams>
              <MatchButton as={Link} to="/schedule">View Details</MatchButton>
            </MatchCard>
          ))}
        </FeaturedMatches>
      </Section>

      <Section>
        <SectionTitle>Points Table Standings</SectionTitle>
        <PointsTablePreview>
          <TableHeader>
            <div>Pos</div>
            <div>Team</div>
            <div>Pts</div>
            <div>NRR</div>
          </TableHeader>
          {topTeams.map(team => (
            <TableRow key={team.id}>
              <div className="position">{team.position}</div>
              <div className="team">
                <TeamLogo color={team.color}>{team.shortName}</TeamLogo>
                {team.name}
              </div>
              <div className="points">{team.points}</div>
              <div className={team.nrr.startsWith('+') ? 'nrr-positive' : 'nrr-negative'}>
                {team.nrr}
              </div>
            </TableRow>
          ))}
        </PointsTablePreview>
        <ViewAllButton as={Link} to="/PointsTable">View Full Points Table</ViewAllButton>
      </Section>

      <Section>
        <SectionTitle>Latest News</SectionTitle>
        <NewsContainer>
          {newsItems.map(news => (
            <NewsCard key={news.id}>
              <NewsImage>
                <img src={news.image} alt={news.title} />
              </NewsImage>
              <NewsContent>
                <NewsDate>{news.date}</NewsDate>
                <NewsTitle>{news.title}</NewsTitle>
                <NewsExcerpt>{news.excerpt}</NewsExcerpt>
                <ReadMoreButton as={Link} to="/news">Read More</ReadMoreButton>
              </NewsContent>
            </NewsCard>
          ))}
        </NewsContainer>
      </Section>

      <Section>
        <SectionTitle>Follow IPL</SectionTitle>
        <SocialMediaContainer>
          <SocialLink href="https://www.instagram.com/iplt20/" target="_blank" rel="noopener noreferrer">
            <SocialIcon className="fab fa-instagram"></SocialIcon>
            <span>Instagram</span>
          </SocialLink>
          <SocialLink href="https://twitter.com/IPL" target="_blank" rel="noopener noreferrer">
            <SocialIcon className="fab fa-twitter"></SocialIcon>
            <span>Twitter</span>
          </SocialLink>
          <SocialLink href="https://www.facebook.com/IPL" target="_blank" rel="noopener noreferrer">
            <SocialIcon className="fab fa-facebook"></SocialIcon>
            <span>Facebook</span>
          </SocialLink>
          <SocialLink href="https://www.youtube.com/user/ipl" target="_blank" rel="noopener noreferrer">
            <SocialIcon className="fab fa-youtube"></SocialIcon>
            <span>YouTube</span>
          </SocialLink>
        </SocialMediaContainer>
      </Section>

      <CTASection>
        <CTAContent>
          <CTATitle>Don't Miss Any Action!</CTATitle>
          <CTADescription>
            Subscribe to our newsletter to get the latest updates, match alerts, and exclusive content delivered to your inbox.
          </CTADescription>
          <CTAForm>
            <CTAInput type="email" placeholder="Enter your email address" />
            <CTAButton>Subscribe</CTAButton>
          </CTAForm>
        </CTAContent>
      </CTASection>
    </HomeContainer>
  );
};

const HomeContainer = styled.div`
  background-color: #f8f9fa;
  min-height: 100vh;
`;

const HeroSection = styled.div`
  background: linear-gradient(rgba(0, 76, 147, 0.9), rgba(0, 54, 112, 0.9)), 
              url('https://i.imgur.com/ipl-stadium.jpg') center/cover;
  color: white;
  padding: 120px 20px;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 15px;
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: 1.8rem;
  margin-bottom: 20px;
  opacity: 0.9;
`;

const HeroDescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.8;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const HeroButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const PrimaryButton = styled.button`
  background-color: #ffcc00;
  color: #004c93;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #ffd633;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const SecondaryButton = styled.button`
  background-color: transparent;
  color: white;
  border: 2px solid white;
  padding: 13px 30px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }
`;

const Section = styled.div`
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: #004c93;
  margin-bottom: 40px;
  text-align: center;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 4px;
    background-color: #ffcc00;
  }
`;

const FeaturedMatches = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const MatchCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const MatchType = styled.div`
  background-color: #004c93;
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-weight: bold;
  display: inline-block;
  margin-bottom: 15px;
`;

const MatchDate = styled.div`
  color: #666;
  margin-bottom: 10px;
`;

const MatchVenue = styled.div`
  color: #333;
  margin-bottom: 20px;
  font-weight: 500;
`;

const MatchTeams = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const TeamInMatch = styled.div`
  font-weight: bold;
  color: #333;
`;

const VS = styled.div`
  margin: 0 15px;
  font-weight: bold;
  color: #666;
  
  @media (max-width: 768px) {
    margin: 0;
  }
`;

const MatchButton = styled.button`
  background-color: #004c93;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const PointsTablePreview = styled.div`
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 0.5fr 2fr 1fr 1fr;
  background-color: #004c93;
  color: white;
  padding: 15px;
  font-weight: 600;
  
  @media (max-width: 768px) {
    grid-template-columns: 0.5fr 1.5fr 1fr 1fr;
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.5fr 2fr 1fr 1fr;
  padding: 15px;
  border-bottom: 1px solid #eee;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background-color: #f5f9ff;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 0.5fr 1.5fr 1fr 1fr;
  }
  
  .position {
    font-weight: bold;
    color: ${props => props.position <= 4 ? '#28a745' : '#dc3545'};
  }
  
  .team {
    display: flex;
    align-items: center;
  }
  
  .points {
    font-weight: bold;
    color: #004c93;
  }
  
  .nrr-positive {
    color: #28a745;
    font-weight: 500;
  }
  
  .nrr-negative {
    color: #dc3545;
    font-weight: 500;
  }
`;

const TeamLogo = styled.div`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: ${props => props.color || '#004c93'};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.8rem;
  margin-right: 10px;
`;

const ViewAllButton = styled.button`
  display: block;
  margin: 0 auto;
  background-color: #004c93;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const NewsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const NewsCard = styled.div`
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const NewsImage = styled.div`
  height: 200px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const NewsContent = styled.div`
  padding: 20px;
`;

const NewsDate = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
`;

const NewsTitle = styled.h3`
  margin: 0 0 10px;
  color: #333;
  font-size: 1.2rem;
`;

const NewsExcerpt = styled.p`
  color: #555;
  margin-bottom: 15px;
  line-height: 1.5;
`;

const ReadMoreButton = styled.button`
  background-color: transparent;
  color: #004c93;
  border: none;
  padding: 0;
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const SocialMediaContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
`;

const SocialLink = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #333;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const SocialIcon = styled.i`
  font-size: 2rem;
  color: #004c93;
  margin-bottom: 10px;
`;

const CTASection = styled.div`
  background: linear-gradient(to right, #004c93, #003670);
  color: white;
  padding: 80px 20px;
  text-align: center;
`;

const CTAContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
`;

const CTADescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
`;

const CTAForm = styled.form`
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const CTAInput = styled.input`
  flex: 1;
  padding: 15px;
  border: none;
  border-radius: 5px 0 0 5px;
  font-size: 1rem;
  
  @media (max-width: 768px) {
    border-radius: 5px;
  }
`;

const CTAButton = styled.button`
  background-color: #ffcc00;
  color: #004c93;
  border: none;
  padding: 0 25px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 0 5px 5px 0;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #ffd633;
  }
  
  @media (max-width: 768px) {
    border-radius: 5px;
    padding: 15px;
  }
`;

export default Home;