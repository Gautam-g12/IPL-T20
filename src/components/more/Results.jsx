import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Results = () => {
  // Match results data
  const matchResults = [
    {
      id: 1,
      date: "May 28, 2025",
      day: "Tuesday",
      time: "19:30",
      matchNumber: "Final",
      team1: "Gujarat Titans",
      team2: "Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      status: "Completed",
      result: "Gujarat Titans won by 5 wickets",
      score: "RR 196/8 (20) | GT 197/5 (19.3)",
      motm: "Rashid Khan (GT)",
      highlights: "https://example.com/highlights/final",
      report: "https://example.com/report/final"
    },
    {
      id: 2,
      date: "May 26, 2025",
      day: "Sunday",
      time: "19:30",
      matchNumber: "Qualifier 2",
      team1: "Rajasthan Royals",
      team2: "Lucknow Super Giants",
      venue: "Narendra Modi Stadium, Ahmedabad",
      status: "Completed",
      result: "Rajasthan Royals won by 4 wickets",
      score: "LSG 154/8 (20) | RR 155/6 (19.4)",
      motm: "Jos Buttler (RR)",
      highlights: "https://example.com/highlights/q2",
      report: "https://example.com/report/q2"
    },
    {
      id: 3,
      date: "May 24, 2025",
      day: "Friday",
      time: "19:30",
      matchNumber: "Eliminator",
      team1: "Lucknow Super Giants",
      team2: "Royal Challengers Bangalore",
      venue: "MA Chidambaram Stadium, Chennai",
      status: "Completed",
      result: "Lucknow Super Giants won by 14 runs",
      score: "LSG 182/6 (20) | RCB 168/8 (20)",
      motm: "Marcus Stoinis (LSG)",
      highlights: "https://example.com/highlights/eliminator",
      report: "https://example.com/report/eliminator"
    },
    {
      id: 4,
      date: "May 23, 2025",
      day: "Thursday",
      time: "19:30",
      matchNumber: "Qualifier 1",
      team1: "Gujarat Titans",
      team2: "Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      status: "Completed",
      result: "Gujarat Titans won by 6 wickets",
      score: "RR 188/6 (20) | GT 189/4 (19.1)",
      motm: "Shubman Gill (GT)",
      highlights: "https://example.com/highlights/q1",
      report: "https://example.com/report/q1"
    },
    {
      id: 5,
      date: "May 19, 2025",
      day: "Monday",
      time: "19:30",
      matchNumber: "League Match 70",
      team1: "Mumbai Indians",
      team2: "Sunrisers Hyderabad",
      venue: "Wankhede Stadium, Mumbai",
      status: "Completed",
      result: "Mumbai Indians won by 8 wickets",
      score: "SRH 162/8 (20) | MI 163/2 (18.4)",
      motm: "Suryakumar Yadav (MI)",
      highlights: "https://example.com/highlights/mi-srh",
      report: "https://example.com/report/mi-srh"
    },
    {
      id: 6,
      date: "May 19, 2025",
      day: "Monday",
      time: "15:30",
      matchNumber: "League Match 69",
      team1: "Royal Challengers Bangalore",
      team2: "Gujarat Titans",
      venue: "M. Chinnaswamy Stadium, Bangalore",
      status: "Completed",
      result: "Royal Challengers Bangalore won by 4 runs",
      score: "GT 178/5 (20) | RCB 179/5 (19.3)",
      motm: "Faf du Plessis (RCB)",
      highlights: "https://example.com/highlights/rcb-gt",
      report: "https://example.com/report/rcb-gt"
    },
    {
      id: 7,
      date: "May 18, 2025",
      day: "Sunday",
      time: "19:30",
      matchNumber: "League Match 68",
      team1: "Chennai Super Kings",
      team2: "Delhi Capitals",
      venue: "MA Chidambaram Stadium, Chennai",
      status: "Completed",
      result: "Delhi Capitals won by 7 wickets",
      score: "CSK 145/8 (20) | DC 146/3 (18.5)",
      motm: "Rishabh Pant (DC)",
      highlights: "https://example.com/highlights/csk-dc",
      report: "https://example.com/report/csk-dc"
    },
    {
      id: 8,
      date: "May 18, 2025",
      day: "Sunday",
      time: "15:30",
      matchNumber: "League Match 67",
      team1: "Kolkata Knight Riders",
      team2: "Punjab Kings",
      venue: "Eden Gardens, Kolkata",
      status: "Completed",
      result: "Kolkata Knight Riders won by 5 wickets",
      score: "PBKS 179/7 (20) | KKR 180/5 (19.2)",
      motm: "Andre Russell (KKR)",
      highlights: "https://example.com/highlights/kkr-pbks",
      report: "https://example.com/report/kkr-pbks"
    }
  ];

  // Upcoming matches
  const upcomingMatches = [
    {
      id: 101,
      date: "March 22, 2026",
      day: "Sunday",
      time: "19:30",
      matchNumber: "Opening Match",
      team1: "Chennai Super Kings",
      team2: "Royal Challengers Bangalore",
      venue: "MA Chidambaram Stadium, Chennai",
      status: "Upcoming"
    },
    {
      id: 102,
      date: "March 23, 2026",
      day: "Monday",
      time: "15:30",
      matchNumber: "Match 2",
      team1: "Mumbai Indians",
      team2: "Delhi Capitals",
      venue: "Wankhede Stadium, Mumbai",
      status: "Upcoming"
    }
  ];

  // State for filters
  const [selectedTeam, setSelectedTeam] = useState("All Teams");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [filteredResults, setFilteredResults] = useState(matchResults);

  // Teams for filter
  const teams = [
    "All Teams",
    "Chennai Super Kings",
    "Delhi Capitals",
    "Gujarat Titans",
    "Kolkata Knight Riders",
    "Lucknow Super Giants",
    "Mumbai Indians",
    "Punjab Kings",
    "Rajasthan Royals",
    "Royal Challengers Bangalore",
    "Sunrisers Hyderabad"
  ];

  // Status options
  const statusOptions = [
    { value: "All", label: "All Matches" },
    { value: "Completed", label: "Completed" },
    { value: "Upcoming", label: "Upcoming" }
  ];

  // Filter results based on selected filters
  useEffect(() => {
    let results = [...matchResults];
    
    if (selectedTeam !== "All Teams") {
      results = results.filter(match => 
        match.team1 === selectedTeam || match.team2 === selectedTeam
      );
    }
    
    setFilteredResults(results);
  }, [selectedTeam]);

  return (
    <ResultsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Results</HeroTitle>
          <HeroSubtitle>Match Scores, Highlights & Reports</HeroSubtitle>
          <HeroDescription>
            Stay updated with all the latest IPL 2025 match results, scores, and detailed reports
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Match Results</SectionTitle>
        
        <Filters>
          <FilterGroup>
            <FilterLabel>Filter by Team:</FilterLabel>
            <FilterSelect 
              value={selectedTeam} 
              onChange={(e) => setSelectedTeam(e.target.value)}
            >
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Match Status:</FilterLabel>
            <FilterSelect 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
        </Filters>

        <ResultsList>
          {filteredResults.map(match => (
            <MatchCard key={match.id}>
              <MatchHeader>
                <MatchNumber>{match.matchNumber}</MatchNumber>
                <MatchStatus status={match.status}>{match.status}</MatchStatus>
              </MatchHeader>
              
              <MatchDate>
                <DateInfo>
                  <div className="date">{match.date}</div>
                  <div className="day">{match.day} | {match.time} IST</div>
                </DateInfo>
                <Venue>{match.venue}</Venue>
              </MatchDate>
              
              <MatchTeams>
                <Team>
                  <TeamName>{match.team1}</TeamName>
                </Team>
                <VS>VS</VS>
                <Team>
                  <TeamName>{match.team2}</TeamName>
                </Team>
              </MatchTeams>
              
              <MatchResult>
                <ResultText>{match.result}</ResultText>
                <Score>{match.score}</Score>
              </MatchResult>
              
              {match.status === "Completed" && (
                <MatchDetails>
                  <MOTM>
                    <MOTMLabel>Man of the Match:</MOTMLabel>
                    <MOTMName>{match.motm}</MOTMName>
                  </MOTM>
                  <MatchActions>
                    <ActionButton href={match.highlights} target="_blank">
                      Highlights
                    </ActionButton>
                    <ActionButton href={match.report} target="_blank">
                      Match Report
                    </ActionButton>
                  </MatchActions>
                </MatchDetails>
              )}
            </MatchCard>
          ))}
        </ResultsList>
      </Section>

      <Section>
        <SectionTitle>Upcoming Matches</SectionTitle>
        <UpcomingList>
          {upcomingMatches.map(match => (
            <MatchCard key={match.id}>
              <MatchHeader>
                <MatchNumber>{match.matchNumber}</MatchNumber>
                <MatchStatus status={match.status}>{match.status}</MatchStatus>
              </MatchHeader>
              
              <MatchDate>
                <DateInfo>
                  <div className="date">{match.date}</div>
                  <div className="day">{match.day} | {match.time} IST</div>
                </DateInfo>
                <Venue>{match.venue}</Venue>
              </MatchDate>
              
              <MatchTeams>
                <Team>
                  <TeamName>{match.team1}</TeamName>
                </Team>
                <VS>VS</VS>
                <Team>
                  <TeamName>{match.team2}</TeamName>
                </Team>
              </MatchTeams>
              
              <UpcomingMessage>Match scheduled</UpcomingMessage>
            </MatchCard>
          ))}
        </UpcomingList>
      </Section>

      <Section>
        <SectionTitle>Season Statistics</SectionTitle>
        <StatsGrid>
          <StatCard>
            <StatIcon>🏏</StatIcon>
            <StatNumber>74</StatNumber>
            <StatLabel>Total Matches</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>🏆</StatIcon>
            <StatNumber>1</StatNumber>
            <StatLabel>Champion</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>🔥</StatIcon>
            <StatNumber>1,248</StatNumber>
            <StatLabel>Total Sixes</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>⚡</StatIcon>
            <StatNumber>237.5</StatNumber>
            <StatLabel>Highest Team Score</StatLabel>
          </StatCard>
        </StatsGrid>
      </Section>
    </ResultsContainer>
  );
};

const ResultsContainer = styled.div`
  background-color: #f8f9fa;
  min-height: 100vh;
`;

const HeroSection = styled.div`
  background: linear-gradient(to right, #004c93, #003670);
  color: white;
  padding: 80px 20px;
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
  opacity: 0.8;
  max-width: 600px;
  margin: 0 auto;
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

const Filters = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
  flex-wrap: wrap;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 200px;
`;

const FilterLabel = styled.label`
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
`;

const FilterSelect = styled.select`
  padding: 10px 15px;
  border-radius: 5px;
  border: 1px solid #ddd;
  background-color: white;
  font-size: 1rem;
  color: #333;
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 60px;
`;

const MatchCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const MatchHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;
`;

const MatchNumber = styled.div`
  font-weight: 600;
  color: #004c93;
`;

const MatchStatus = styled.div`
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  background-color: ${props => {
    switch(props.status) {
      case "Completed": return "#28a745";
      case "Upcoming": return "#007bff";
      default: return "#6c757d";
    }
  }};
  color: white;
`;

const MatchDate = styled.div`
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
`;

const DateInfo = styled.div`
  .date {
    font-weight: 600;
    color: #333;
  }
  
  .day {
    color: #666;
    font-size: 0.9rem;
  }
`;

const Venue = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const MatchTeams = styled.div`
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #eee;
`;

const Team = styled.div`
  text-align: center;
  flex: 1;
`;

const TeamName = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
`;

const VS = styled.div`
  margin: 0 30px;
  font-weight: bold;
  color: #666;
  font-size: 1.2rem;
`;

const MatchResult = styled.div`
  padding: 20px;
  text-align: center;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;
`;

const ResultText = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const Score = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const MatchDetails = styled.div`
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MOTM = styled.div`
  display: flex;
  align-items: center;
`;

const MOTMLabel = styled.div`
  color: #666;
  margin-right: 10px;
`;

const MOTMName = styled.div`
  font-weight: 600;
  color: #004c93;
`;

const MatchActions = styled.div`
  display: flex;
  gap: 15px;
`;

const ActionButton = styled.a`
  background-color: #004c93;
  color: white;
  padding: 8px 15px;
  border-radius: 5px;
  text-decoration: none;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const UpcomingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 60px;
`;

const UpcomingMessage = styled.div`
  padding: 15px 20px;
  text-align: center;
  color: #666;
  font-style: italic;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;

const StatCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StatIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 15px;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #004c93;
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  color: #666;
`;

export default Results;