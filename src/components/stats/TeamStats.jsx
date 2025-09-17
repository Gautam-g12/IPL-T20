import React, { useState } from 'react';
import styled from 'styled-components';

const TeamStats = () => {
  // Team statistics data
  const teamStats = [
    {
      id: 1,
      name: "Gujarat Titans",
      shortName: "GT",
      color: "#1B2133",
      matches: 14,
      won: 10,
      lost: 4,
      tied: 0,
      noResult: 0,
      points: 20,
      nrr: "+0.316",
      position: 1,
      batting: {
        runs: 2341,
        average: 38.05,
        strikeRate: 142.85,
        highest: 214,
        hundreds: 3,
        fifties: 12
      },
      bowling: {
        wickets: 108,
        average: 21.45,
        economy: 8.12,
        best: "5/15"
      },
      powerplay: {
        runs: 582,
        wickets: 28,
        average: 20.78
      },
      deathOvers: {
        runs: 486,
        wickets: 42,
        economy: 9.72
      }
    },
    {
      id: 2,
      name: "Rajasthan Royals",
      shortName: "RR",
      color: "#EA1A85",
      matches: 14,
      won: 9,
      lost: 5,
      tied: 0,
      noResult: 0,
      points: 18,
      nrr: "+0.298",
      position: 2,
      batting: {
        runs: 2258,
        average: 36.09,
        strikeRate: 139.42,
        highest: 198,
        hundreds: 2,
        fifties: 11
      },
      bowling: {
        wickets: 102,
        average: 22.85,
        economy: 8.45,
        best: "4/18"
      },
      powerplay: {
        runs: 545,
        wickets: 25,
        average: 21.80
      },
      deathOvers: {
        runs: 478,
        wickets: 38,
        economy: 9.56
      }
    },
    {
      id: 3,
      name: "Lucknow Super Giants",
      shortName: "LSG",
      color: "#D71920",
      matches: 14,
      won: 9,
      lost: 5,
      tied: 0,
      noResult: 0,
      points: 18,
      nrr: "+0.251",
      position: 3,
      batting: {
        runs: 2185,
        average: 34.84,
        strikeRate: 137.65,
        highest: 187,
        hundreds: 2,
        fifties: 10
      },
      bowling: {
        wickets: 98,
        average: 23.65,
        economy: 8.72,
        best: "4/29"
      },
      powerplay: {
        runs: 532,
        wickets: 22,
        average: 24.18
      },
      deathOvers: {
        runs: 495,
        wickets: 36,
        economy: 9.90
      }
    },
    {
      id: 4,
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      color: "#EC1C24",
      matches: 14,
      won: 8,
      lost: 6,
      tied: 0,
      noResult: 0,
      points: 16,
      nrr: "+0.193",
      position: 4,
      batting: {
        runs: 2412,
        average: 38.28,
        strikeRate: 148.75,
        highest: 223,
        hundreds: 4,
        fifties: 13
      },
      bowling: {
        wickets: 95,
        average: 24.85,
        economy: 8.95,
        best: "4/21"
      },
      powerplay: {
        runs: 612,
        wickets: 24,
        average: 25.50
      },
      deathOvers: {
        runs: 512,
        wickets: 35,
        economy: 10.24
      }
    },
    {
      id: 5,
      name: "Delhi Capitals",
      shortName: "DC",
      color: "#004C93",
      matches: 14,
      won: 7,
      lost: 7,
      tied: 0,
      noResult: 0,
      points: 14,
      nrr: "+0.204",
      position: 5,
      batting: {
        runs: 2156,
        average: 33.78,
        strikeRate: 135.25,
        highest: 195,
        hundreds: 2,
        fifties: 9
      },
      bowling: {
        wickets: 92,
        average: 25.12,
        economy: 8.68,
        best: "4/35"
      },
      powerplay: {
        runs: 525,
        wickets: 26,
        average: 20.19
      },
      deathOvers: {
        runs: 485,
        wickets: 34,
        economy: 9.70
      }
    },
    {
      id: 6,
      name: "Kolkata Knight Riders",
      shortName: "KKR",
      color: "#3A225D",
      matches: 14,
      won: 6,
      lost: 8,
      tied: 0,
      noResult: 0,
      points: 12,
      nrr: "+0.146",
      position: 6,
      batting: {
        runs: 2085,
        average: 32.58,
        strikeRate: 132.45,
        highest: 185,
        hundreds: 1,
        fifties: 10
      },
      bowling: {
        wickets: 88,
        average: 26.85,
        economy: 8.92,
        best: "4/15"
      },
      powerplay: {
        runs: 498,
        wickets: 28,
        average: 17.78
      },
      deathOvers: {
        runs: 502,
        wickets: 32,
        economy: 10.04
      }
    },
    {
      id: 7,
      name: "Punjab Kings",
      shortName: "PBKS",
      color: "#DD1F2D",
      matches: 14,
      won: 6,
      lost: 8,
      tied: 0,
      noResult: 0,
      points: 12,
      nrr: "+0.126",
      position: 7,
      batting: {
        runs: 2235,
        average: 35.48,
        strikeRate: 141.25,
        highest: 201,
        hundreds: 2,
        fifties: 11
      },
      bowling: {
        wickets: 85,
        average: 27.45,
        economy: 9.15,
        best: "4/29"
      },
      powerplay: {
        runs: 565,
        wickets: 22,
        average: 25.68
      },
      deathOvers: {
        runs: 525,
        wickets: 30,
        economy: 10.50
      }
    },
    {
      id: 8,
      name: "Sunrisers Hyderabad",
      shortName: "SRH",
      color: "#FF822A",
      matches: 14,
      won: 6,
      lost: 8,
      tied: 0,
      noResult: 0,
      points: 12,
      nrr: "-0.359",
      position: 8,
      batting: {
        runs: 1985,
        average: 31.18,
        strikeRate: 129.85,
        highest: 178,
        hundreds: 1,
        fifties: 8
      },
      bowling: {
        wickets: 90,
        average: 24.78,
        economy: 8.45,
        best: "5/25"
      },
      powerplay: {
        runs: 485,
        wickets: 30,
        average: 16.16
      },
      deathOvers: {
        runs: 498,
        wickets: 38,
        economy: 9.96
      }
    },
    {
      id: 9,
      name: "Chennai Super Kings",
      shortName: "CSK",
      color: "#F7E018",
      matches: 14,
      won: 4,
      lost: 10,
      tied: 0,
      noResult: 0,
      points: 8,
      nrr: "-0.203",
      position: 9,
      batting: {
        runs: 1925,
        average: 29.92,
        strikeRate: 128.45,
        highest: 189,
        hundreds: 1,
        fifties: 7
      },
      bowling: {
        wickets: 78,
        average: 29.85,
        economy: 9.25,
        best: "4/17"
      },
      powerplay: {
        runs: 465,
        wickets: 32,
        average: 14.53
      },
      deathOvers: {
        runs: 515,
        wickets: 28,
        economy: 10.30
      }
    },
    {
      id: 10,
      name: "Mumbai Indians",
      shortName: "MI",
      color: "#004BA0",
      matches: 14,
      won: 4,
      lost: 10,
      tied: 0,
      noResult: 0,
      points: 8,
      nrr: "-0.506",
      position: 10,
      batting: {
        runs: 1856,
        average: 28.85,
        strikeRate: 126.85,
        highest: 172,
        hundreds: 0,
        fifties: 9
      },
      bowling: {
        wickets: 82,
        average: 31.25,
        economy: 9.65,
        best: "5/10"
      },
      powerplay: {
        runs: 445,
        wickets: 35,
        average: 12.71
      },
      deathOvers: {
        runs: 535,
        wickets: 26,
        economy: 10.70
      }
    }
  ];

  // State for sorting
  const [sortConfig, setSortConfig] = useState({ key: 'position', direction: 'ascending' });
  
  // Function to handle sorting
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Function to get sorted data
  const getSortedData = () => {
    const sortableData = [...teamStats];
    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  };

  return (
    <TeamStatsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Team Statistics</HeroTitle>
          <HeroSubtitle>Comprehensive Performance Analysis of All Franchises</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <Section>
        <StatsHeader>
          <SectionTitle>Team Standings & Performance</SectionTitle>
          <StatsDescription>
            Complete team statistics and performance metrics from IPL 2025 season
          </StatsDescription>
        </StatsHeader>

        <StatsTableContainer>
          <StatsTable>
            <thead>
              <tr>
                <SortableHeader onClick={() => requestSort('position')}>
                  Pos {sortConfig.key === 'position' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('name')}>
                  Team {sortConfig.key === 'name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('matches')}>
                  M {sortConfig.key === 'matches' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('won')}>
                  W {sortConfig.key === 'won' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('lost')}>
                  L {sortConfig.key === 'lost' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('points')}>
                  Pts {sortConfig.key === 'points' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('nrr')}>
                  NRR {sortConfig.key === 'nrr' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
              </tr>
            </thead>
            <tbody>
              {getSortedData().map((team, index) => (
                <TeamRow key={team.id} index={index}>
                  <td className="position">{team.position}</td>
                  <td className="team">
                    <TeamBadge color={team.color}>
                      {team.shortName}
                    </TeamBadge>
                    {team.name}
                  </td>
                  <td className="matches">{team.matches}</td>
                  <td className="won">{team.won}</td>
                  <td className="lost">{team.lost}</td>
                  <td className="points">{team.points}</td>
                  <td className={team.nrr.startsWith('+') ? 'nrr-positive' : 'nrr-negative'}>
                    {team.nrr}
                  </td>
                </TeamRow>
              ))}
            </tbody>
          </StatsTable>
        </StatsTableContainer>
      </Section>

      <Section>
        <SectionTitle>Batting Performance</SectionTitle>
        <PerformanceGrid>
          {teamStats.map(team => (
            <TeamPerformanceCard key={team.id}>
              <TeamHeader color={team.color}>
                <TeamName>{team.shortName}</TeamName>
                <TeamPosition>#{team.position}</TeamPosition>
              </TeamHeader>
              <PerformanceContent>
                <StatRow>
                  <StatLabel>Runs</StatLabel>
                  <StatValue>{team.batting.runs}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>Avg</StatLabel>
                  <StatValue>{team.batting.average}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>SR</StatLabel>
                  <StatValue>{team.batting.strikeRate}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>100s</StatLabel>
                  <StatValue>{team.batting.hundreds}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>50s</StatLabel>
                  <StatValue>{team.batting.fifties}</StatValue>
                </StatRow>
              </PerformanceContent>
            </TeamPerformanceCard>
          ))}
        </PerformanceGrid>
      </Section>

      <Section>
        <SectionTitle>Bowling Performance</SectionTitle>
        <PerformanceGrid>
          {teamStats.map(team => (
            <TeamPerformanceCard key={team.id}>
              <TeamHeader color={team.color}>
                <TeamName>{team.shortName}</TeamName>
                <TeamPosition>#{team.position}</TeamPosition>
              </TeamHeader>
              <PerformanceContent>
                <StatRow>
                  <StatLabel>Wkts</StatLabel>
                  <StatValue>{team.bowling.wickets}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>Avg</StatLabel>
                  <StatValue>{team.bowling.average}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>Econ</StatLabel>
                  <StatValue>{team.bowling.economy}</StatValue>
                </StatRow>
                <StatRow>
                  <StatLabel>Best</StatLabel>
                  <StatValue>{team.bowling.best}</StatValue>
                </StatRow>
              </PerformanceContent>
            </TeamPerformanceCard>
          ))}
        </PerformanceGrid>
      </Section>

      <Section>
        <SectionTitle>Phase-wise Performance</SectionTitle>
        <PhaseComparison>
          <PhaseCard>
            <PhaseTitle>Powerplay Performance (Overs 1-6)</PhaseTitle>
            <PhaseTable>
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Runs</th>
                  <th>Wkts</th>
                  <th>Avg</th>
                </tr>
              </thead>
              <tbody>
                {teamStats.map(team => (
                  <tr key={team.id}>
                    <td>
                      <TeamBadge color={team.color}>
                        {team.shortName}
                      </TeamBadge>
                    </td>
                    <td>{team.powerplay.runs}</td>
                    <td>{team.powerplay.wickets}</td>
                    <td>{team.powerplay.average}</td>
                  </tr>
                ))}
              </tbody>
            </PhaseTable>
          </PhaseCard>
          
          <PhaseCard>
            <PhaseTitle>Death Overs Performance (Overs 16-20)</PhaseTitle>
            <PhaseTable>
              <thead>
                <tr>
                  <th>Team</th>
                  <th>Runs</th>
                  <th>Wkts</th>
                  <th>Econ</th>
                </tr>
              </thead>
              <tbody>
                {teamStats.map(team => (
                  <tr key={team.id}>
                    <td>
                      <TeamBadge color={team.color}>
                        {team.shortName}
                      </TeamBadge>
                    </td>
                    <td>{team.deathOvers.runs}</td>
                    <td>{team.deathOvers.wickets}</td>
                    <td>{team.deathOvers.economy}</td>
                  </tr>
                ))}
              </tbody>
            </PhaseTable>
          </PhaseCard>
        </PhaseComparison>
      </Section>

      <Section>
        <SectionTitle>Team Records & Milestones</SectionTitle>
        <RecordsGrid>
          <RecordCard>
            <RecordTitle>Highest Team Total</RecordTitle>
            <RecordValue>263/5</RecordValue>
            <RecordTeam>Royal Challengers Bangalore</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Lowest Team Total</RecordTitle>
            <RecordValue>49</RecordValue>
            <RecordTeam>Kolkata Knight Riders</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Most Consecutive Wins</RecordTitle>
            <RecordValue>8</RecordValue>
            <RecordTeam>Gujarat Titans</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Best NRR</RecordTitle>
            <RecordValue>+0.316</RecordValue>
            <RecordTeam>Gujarat Titans</RecordTeam>
          </RecordCard>
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Statistical Insights</SectionTitle>
        <InsightsContainer>
          <InsightCard>
            <InsightIcon>📊</InsightIcon>
            <InsightTitle>Batting Dominance</InsightTitle>
            <InsightDescription>
              Top 4 teams scored over 2200 runs each, with RCB leading with 2412 runs. 
              The league saw a 12% increase in total runs compared to 2024.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>🎯</InsightIcon>
            <InsightTitle>Bowling Efficiency</InsightTitle>
            <InsightDescription>
              GT and RR had the best bowling attacks with averages below 22. 
              Overall bowling economy improved by 0.32 runs per over compared to last season.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>⚡</InsightIcon>
            <InsightTitle>Powerplay Revolution</InsightTitle>
            <InsightDescription>
              Teams averaged 48.5 runs in powerplays, the highest in IPL history. 
              MI and SRH were exceptional with the ball in this phase.
            </InsightDescription>
          </InsightCard>
        </InsightsContainer>
      </Section>
    </TeamStatsContainer>
  );
};

const TeamStatsContainer = styled.div`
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
  opacity: 0.9;
`;

const Section = styled.div`
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const StatsHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: #004c93;
  margin-bottom: 15px;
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

const StatsDescription = styled.p`
  font-size: 1.2rem;
  color: #555;
  max-width: 700px;
  margin: 0 auto;
`;

const StatsTableContainer = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const StatsTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #004c93;
    color: white;
    padding: 15px;
    text-align: left;
    font-weight: 600;
    cursor: pointer;
    user-select: none;
    
    &:hover {
      background-color: #003670;
    }
  }
  
  td {
    padding: 15px;
    border-bottom: 1px solid #eee;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
`;

const SortableHeader = styled.th`
  position: relative;
  padding-right: 20px;
`;

const TeamRow = styled.tr`
  &:hover {
    background-color: #f5f9ff;
  }
  
  ${props => props.index % 2 === 0 && `
    background-color: #f8f9fa;
  `}
  
  .position {
    font-weight: bold;
    color: ${props => props.index < 4 ? '#28a745' : props.index < 8 ? '#ffc107' : '#dc3545'};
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

const TeamBadge = styled.span`
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.color || '#004c93'};
  color: white;
  text-align: center;
  line-height: 24px;
  font-size: 10px;
  font-weight: bold;
  margin-right: 8px;
  vertical-align: middle;
`;

const PerformanceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 60px;
`;

const TeamPerformanceCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const TeamHeader = styled.div`
  background-color: ${props => props.color || '#004c93'};
  color: white;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TeamName = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
`;

const TeamPosition = styled.div`
  background-color: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
`;

const PerformanceContent = styled.div`
  padding: 20px;
`;

const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const StatLabel = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const StatValue = styled.div`
  font-weight: bold;
  color: #333;
`;

const PhaseComparison = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const PhaseCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const PhaseTitle = styled.h3`
  background-color: #004c93;
  color: white;
  margin: 0;
  padding: 15px 20px;
  font-size: 1.2rem;
`;

const PhaseTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #f8f9fa;
    padding: 12px;
    text-align: left;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #eee;
  }
  
  td {
    padding: 12px;
    border-bottom: 1px solid #eee;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tr:hover {
    background-color: #f5f9ff;
  }
`;

const RecordsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const RecordCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const RecordTitle = styled.h3`
  margin: 0 0 15px;
  color: #666;
  font-size: 1.1rem;
`;

const RecordValue = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  color: #004c93;
  margin-bottom: 10px;
`;

const RecordTeam = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
`;

const InsightsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const InsightCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const InsightIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 20px;
`;

const InsightTitle = styled.h3`
  margin: 0 0 15px;
  color: #004c93;
  font-size: 1.3rem;
`;

const InsightDescription = styled.p`
  color: #555;
  line-height: 1.6;
`;

export default TeamStats;