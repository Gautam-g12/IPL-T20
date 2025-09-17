import React from "react";
import styled from "styled-components";

const Playoffs = () => {
  // Playoff teams data
  const playoffTeams = [
    {
      id: 1,
      name: "Gujarat Titans",
      shortName: "GT",
      color: "#1B2133",
      position: 1,
    },
    {
      id: 2,
      name: "Rajasthan Royals",
      shortName: "RR",
      color: "#EA1A85",
      position: 2,
    },
    {
      id: 3,
      name: "Lucknow Super Giants",
      shortName: "LSG",
      color: "#D71920",
      position: 3,
    },
    {
      id: 4,
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      color: "#EC1C24",
      position: 4,
    },
  ];

  // Playoff matches data
  const playoffMatches = [
    {
      id: 1,
      name: "Qualifier 1",
      date: "May 23, 2023",
      time: "19:30 IST",
      venue: "MA Chidambaram Stadium, Chennai",
      team1: playoffTeams[0],
      team2: playoffTeams[1],
      status: "Completed",
      result: "Gujarat Titans won by 6 wickets",
    },
    {
      id: 2,
      name: "Eliminator",
      date: "May 24, 2023",
      time: "19:30 IST",
      venue: "MA Chidambaram Stadium, Chennai",
      team1: playoffTeams[2],
      team2: playoffTeams[3],
      status: "Completed",
      result: "Lucknow Super Giants won by 14 runs",
    },
    {
      id: 3,
      name: "Qualifier 2",
      date: "May 26, 2023",
      time: "19:30 IST",
      venue: "Narendra Modi Stadium, Ahmedabad",
      team1: playoffTeams[1],
      team2: playoffTeams[2],
      status: "Completed",
      result: "Rajasthan Royals won by 4 wickets",
    },
    {
      id: 4,
      name: "Final",
      date: "May 28, 2023",
      time: "19:30 IST",
      venue: "Narendra Modi Stadium, Ahmedabad",
      team1: playoffTeams[0],
      team2: playoffTeams[1],
      status: "Completed",
      result: "Gujarat Titans won by 5 wickets",
    },
  ];

  // Stadiums data
  const stadiums = [
    {
      id: 1,
      name: "MA Chidambaram Stadium",
      city: "Chennai",
      capacity: "50,000",
      image: "/Stadium/MA-Chidambaram-Stadium-.webp",
    },
    {
      id: 2,
      name: "Narendra Modi Stadium",
      city: "Ahmedabad",
      capacity: "132,000",
      image: "/Stadium/Narendra-Modi-Stadium-1.jpg",
    },
  ];

  return (
    <PlayoffsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2023 Playoffs</HeroTitle>
          <HeroSubtitle>The Road To The Championship</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Playoff Teams</SectionTitle>
        <TeamsContainer>
          {playoffTeams.map((team) => (
            <TeamCard key={team.id} color={team.color}>
              <TeamPosition>{team.position}</TeamPosition>
              <TeamLogo>{team.shortName}</TeamLogo>
              <TeamName>{team.name}</TeamName>
            </TeamCard>
          ))}
        </TeamsContainer>
      </Section>

      <Section>
        <SectionTitle>Playoff Schedule</SectionTitle>
        <MatchesContainer>
          {playoffMatches.map((match) => (
            <MatchCard key={match.id}>
              <MatchHeader>
                <MatchName>{match.name}</MatchName>
                <MatchStatus>{match.status}</MatchStatus>
              </MatchHeader>
              <MatchInfo>
                <MatchDate>
                  {match.date} | {match.time}
                </MatchDate>
                <MatchVenue>{match.venue}</MatchVenue>
              </MatchInfo>
              <MatchTeams>
                <TeamInMatch color={match.team1.color}>
                  {match.team1.name}
                </TeamInMatch>
                <VS>VS</VS>
                <TeamInMatch color={match.team2.color}>
                  {match.team2.name}
                </TeamInMatch>
              </MatchTeams>
              {match.status === "Completed" && (
                <MatchResult>{match.result}</MatchResult>
              )}
            </MatchCard>
          ))}
        </MatchesContainer>
      </Section>

      <Section>
        <SectionTitle>Playoff Venues</SectionTitle>
        <StadiumsContainer>
          {stadiums.map((stadium) => (
            <StadiumCard key={stadium.id}>
              <StadiumImage>
                <img src={stadium.image} alt={stadium.name} />
              </StadiumImage>
              <StadiumInfo>
                <StadiumName>{stadium.name}</StadiumName>
                <StadiumDetails>
                  <StadiumCity>{stadium.city}</StadiumCity>
                  <StadiumCapacity>
                    Capacity: {stadium.capacity}
                  </StadiumCapacity>
                </StadiumDetails>
              </StadiumInfo>
            </StadiumCard>
          ))}
        </StadiumsContainer>
      </Section>
    </PlayoffsContainer>
  );
};

const PlayoffsContainer = styled.div`
  background-color: silver;
  min-height: 100vh;
`;

const HeroSection = styled.div`
  background: linear-gradient(to right, #004c93, #003670);
  color: white;
  padding: 60px 20px;
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 10px;
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: 1.5rem;
  opacity: 0.9;
`;

const Section = styled.div`
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: #004c93;
  margin-bottom: 30px;
  text-align: center;
  position: relative;

  &:after {
    content: "";
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background-color: #004c93;
  }
`;

const TeamsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
`;

const TeamCard = styled.div`
  background: white;
  color: golden;
  border-radius: 10px;
  padding: 25px;
  width: 220px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  position: relative;
  overflow: hidden;
  &:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background-color: ${(props) => props.color || "#004c93"};
  }

  &:hover {
    transform: translateY(-5px);
  }
`;

const TeamPosition = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: #004c93;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
`;

const TeamLogo = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${(props) => props.color || "#004c93"};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.8rem;
  margin: 0 auto 20px;
`;

const TeamName = styled.h3`
  font-size: 1.2rem;
  margin: 0;
  color: #333;
`;

const MatchesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const MatchCard = styled.div`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const MatchHeader = styled.div`
  background-color: #004c93;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MatchName = styled.h3`
  margin: 0;
  font-size: 1.3rem;
`;

const MatchStatus = styled.span`
  background-color: rgba(255, 255, 255, 0.2);
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const MatchInfo = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
`;

const MatchDate = styled.div`
  font-weight: 500;
  color: #333;
  margin-bottom: 5px;
`;

const MatchVenue = styled.div`
  color: #666;
`;

const MatchTeams = styled.div`
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const TeamInMatch = styled.div`
  background-color: ${(props) => props.color || "#004c93"};
  color: white;
  padding: 10px 15px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.9rem;
  text-align: center;
  max-width: 45%;
`;

const VS = styled.div`
  font-weight: bold;
  color: #666;
`;

const MatchResult = styled.div`
  background-color: #f8f9fa;
  padding: 15px 20px;
  color: #333;
  font-weight: 500;
  border-top: 1px solid #eee;
`;

const StadiumsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 30px;
`;

const StadiumCard = styled.div`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const StadiumImage = styled.div`
  height: 220px;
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

const StadiumInfo = styled.div`
  padding: 20px;
`;

const StadiumName = styled.h3`
  margin: 0 0 10px;
  color: #333;
  font-size: 1.4rem;
`;

const StadiumDetails = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StadiumCity = styled.div`
  color: #666;
`;

const StadiumCapacity = styled.div`
  background-color: #f8f9fa;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #555;
`;

export default Playoffs;
