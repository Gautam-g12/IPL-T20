import React, { useState } from 'react';
import styled from 'styled-components';

const BowlStats = () => {
  // Bowling statistics data
  const bowlingStats = [
    {
      rank: 1,
      player: "Mohammed Shami",
      team: "Gujarat Titans",
      matches: 14,
      innings: 14,
      wickets: 28,
      average: 15.32,
      economy: 7.18,
      strikeRate: 12.8,
      fourWickets: 3,
      fiveWickets: 2,
      best: "5/15"
    },
    {
      rank: 2,
      player: "Rashid Khan",
      team: "Gujarat Titans",
      matches: 14,
      innings: 14,
      wickets: 27,
      average: 16.85,
      economy: 6.92,
      strikeRate: 14.6,
      fourWickets: 2,
      fiveWickets: 1,
      best: "4/24"
    },
    {
      rank: 3,
      player: "Jasprit Bumrah",
      team: "Mumbai Indians",
      matches: 14,
      innings: 14,
      wickets: 26,
      average: 17.42,
      economy: 7.05,
      strikeRate: 14.8,
      fourWickets: 2,
      fiveWickets: 1,
      best: "5/10"
    },
    {
      rank: 4,
      player: "Yuzvendra Chahal",
      team: "Rajasthan Royals",
      matches: 14,
      innings: 14,
      wickets: 25,
      average: 18.24,
      economy: 7.85,
      strikeRate: 13.9,
      fourWickets: 3,
      fiveWickets: 0,
      best: "4/17"
    },
    {
      rank: 5,
      player: "Arshdeep Singh",
      team: "Punjab Kings",
      matches: 14,
      innings: 14,
      wickets: 24,
      average: 19.12,
      economy: 7.68,
      strikeRate: 14.9,
      fourWickets: 2,
      fiveWickets: 1,
      best: "4/29"
    },
    {
      rank: 6,
      player: "Mohammed Siraj",
      team: "Royal Challengers Bangalore",
      matches: 14,
      innings: 14,
      wickets: 23,
      average: 20.15,
      economy: 8.12,
      strikeRate: 14.9,
      fourWickets: 2,
      fiveWickets: 1,
      best: "4/21"
    },
    {
      rank: 7,
      player: "Umran Malik",
      team: "Sunrisers Hyderabad",
      matches: 14,
      innings: 14,
      wickets: 22,
      average: 21.45,
      economy: 9.18,
      strikeRate: 14.0,
      fourWickets: 1,
      fiveWickets: 1,
      best: "5/25"
    },
    {
      rank: 8,
      player: "Kuldeep Yadav",
      team: "Delhi Capitals",
      matches: 14,
      innings: 14,
      wickets: 21,
      average: 22.38,
      economy: 7.92,
      strikeRate: 16.9,
      fourWickets: 2,
      fiveWickets: 0,
      best: "4/35"
    },
    {
      rank: 9,
      player: "Trent Boult",
      team: "Rajasthan Royals",
      matches: 14,
      innings: 14,
      wickets: 20,
      average: 23.65,
      economy: 8.45,
      strikeRate: 16.8,
      fourWickets: 1,
      fiveWickets: 1,
      best: "4/18"
    },
    {
      rank: 10,
      player: "Varun Chakaravarthy",
      team: "Kolkata Knight Riders",
      matches: 14,
      innings: 14,
      wickets: 19,
      average: 24.78,
      economy: 7.65,
      strikeRate: 19.4,
      fourWickets: 1,
      fiveWickets: 0,
      best: "4/15"
    }
  ];

  // State for sorting
  const [sortConfig, setSortConfig] = useState({ key: 'rank', direction: 'ascending' });
  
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
    const sortableData = [...bowlingStats];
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

  // Team colors for visual identification
  const teamColors = {
    "Gujarat Titans": "#1B2133",
    "Mumbai Indians": "#004BA0",
    "Rajasthan Royals": "#EA1A85",
    "Punjab Kings": "#DD1F2D",
    "Royal Challengers Bangalore": "#EC1C24",
    "Sunrisers Hyderabad": "#FF822A",
    "Delhi Capitals": "#004C93",
    "Kolkata Knight Riders": "#3A225D"
  };

  return (
    <BowlStatsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Bowling Statistics</HeroTitle>
          <HeroSubtitle>Top Wicket Takers & Performance Metrics</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <Section>
        <StatsHeader>
          <SectionTitle>Bowling Leaders</SectionTitle>
          <StatsDescription>
            Comprehensive bowling statistics from IPL 2025 season featuring the top performers
          </StatsDescription>
        </StatsHeader>

        <StatsTableContainer>
          <StatsTable>
            <thead>
              <tr>
                <SortableHeader onClick={() => requestSort('rank')}>
                  Rank {sortConfig.key === 'rank' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('player')}>
                  Player {sortConfig.key === 'player' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('team')}>
                  Team {sortConfig.key === 'team' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('matches')}>
                  M {sortConfig.key === 'matches' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('innings')}>
                  I {sortConfig.key === 'innings' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('wickets')}>
                  Wkts {sortConfig.key === 'wickets' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('average')}>
                  Avg {sortConfig.key === 'average' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('economy')}>
                  Econ {sortConfig.key === 'economy' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('strikeRate')}>
                  SR {sortConfig.key === 'strikeRate' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('fourWickets')}>
                  4w {sortConfig.key === 'fourWickets' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('fiveWickets')}>
                  5w {sortConfig.key === 'fiveWickets' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('best')}>
                  Best {sortConfig.key === 'best' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
              </tr>
            </thead>
            <tbody>
              {getSortedData().map((player, index) => (
                <PlayerRow key={player.rank} index={index}>
                  <td className="rank">{player.rank}</td>
                  <td className="player">
                    <PlayerName>{player.player}</PlayerName>
                  </td>
                  <td className="team">
                    <TeamBadge color={teamColors[player.team]}>
                      {player.team.split(' ').map(word => word[0]).join('')}
                    </TeamBadge>
                    {player.team}
                  </td>
                  <td className="matches">{player.matches}</td>
                  <td className="innings">{player.innings}</td>
                  <td className="wickets">{player.wickets}</td>
                  <td className="average">{player.average}</td>
                  <td className="economy">{player.economy}</td>
                  <td className="strike-rate">{player.strikeRate}</td>
                  <td className="four-wickets">{player.fourWickets}</td>
                  <td className="five-wickets">{player.fiveWickets}</td>
                  <td className="best">{player.best}</td>
                </PlayerRow>
              ))}
            </tbody>
          </StatsTable>
        </StatsTableContainer>
      </Section>

      <Section>
        <SectionTitle>Bowling Records & Milestones</SectionTitle>
        <RecordsGrid>
          <RecordCard>
            <RecordTitle>Most Wickets</RecordTitle>
            <RecordValue>28</RecordValue>
            <RecordPlayer>Mohammed Shami</RecordPlayer>
            <RecordTeam>GT</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Best Bowling</RecordTitle>
            <RecordValue>5/10</RecordValue>
            <RecordPlayer>Jasprit Bumrah</RecordPlayer>
            <RecordTeam>MI</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Best Economy</RecordTitle>
            <RecordValue>6.92</RecordValue>
            <RecordPlayer>Rashid Khan</RecordPlayer>
            <RecordTeam>GT</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Best Strike Rate</RecordTitle>
            <RecordValue>12.8</RecordValue>
            <RecordPlayer>Mohammed Shami</RecordPlayer>
            <RecordTeam>GT</RecordTeam>
          </RecordCard>
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Statistical Insights</SectionTitle>
        <InsightsContainer>
          <InsightCard>
            <InsightIcon>🎳</InsightIcon>
            <InsightTitle>Pace vs Spin Battle</InsightTitle>
            <InsightDescription>
              Fast bowlers claimed 60% of total wickets in IPL 2025, with seamers dominating 
              the powerplay and death overs while spinners controlled the middle phase.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>📊</InsightIcon>
            <InsightTitle>Economy Revolution</InsightTitle>
            <InsightDescription>
              Despite high scores, bowlers maintained an average economy of 7.85, 
              the second-best in IPL history, showcasing improved bowling strategies.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>🏆</InsightIcon>
            <InsightTitle>Wicket-Taking Consistency</InsightTitle>
            <InsightDescription>
              Top 5 wicket-takers all averaged below 20 runs per wicket, highlighting 
              the importance of strike bowlers in the modern T20 game.
            </InsightDescription>
          </InsightCard>
        </InsightsContainer>
      </Section>

      <Section>
        <SectionTitle>Bowling Performance Analysis</SectionTitle>
        <PerformanceContainer>
          <PerformanceCard>
            <PerformanceTitle>Powerplay Specialists</PerformanceTitle>
            <PerformanceList>
              <PerformanceItem>
                <PlayerName>Mohammed Shami (GT)</PlayerName>
                <PerformanceStat>18 wickets at 12.4 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Trent Boult (RR)</PlayerName>
                <PerformanceStat>15 wickets at 18.2 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Arshdeep Singh (PBKS)</PlayerName>
                <PerformanceStat>14 wickets at 16.8 avg</PerformanceStat>
              </PerformanceItem>
            </PerformanceList>
          </PerformanceCard>
          
          <PerformanceCard>
            <PerformanceTitle>Death Over Masters</PerformanceTitle>
            <PerformanceList>
              <PerformanceItem>
                <PlayerName>Jasprit Bumrah (MI)</PlayerName>
                <PerformanceStat>16 wickets at 14.2 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Umran Malik (SRH)</PlayerName>
                <PerformanceStat>14 wickets at 19.5 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Mohammed Siraj (RCB)</PlayerName>
                <PerformanceStat>13 wickets at 17.8 avg</PerformanceStat>
              </PerformanceItem>
            </PerformanceList>
          </PerformanceCard>
          
          <PerformanceCard>
            <PerformanceTitle>Middle Overs Spinners</PerformanceTitle>
            <PerformanceList>
              <PerformanceItem>
                <PlayerName>Rashid Khan (GT)</PlayerName>
                <PerformanceStat>20 wickets at 15.8 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Yuzvendra Chahal (RR)</PlayerName>
                <PerformanceStat>18 wickets at 17.2 avg</PerformanceStat>
              </PerformanceItem>
              <PerformanceItem>
                <PlayerName>Kuldeep Yadav (DC)</PlayerName>
                <PerformanceStat>16 wickets at 20.5 avg</PerformanceStat>
              </PerformanceItem>
            </PerformanceList>
          </PerformanceCard>
        </PerformanceContainer>
      </Section>
    </BowlStatsContainer>
  );
};

const BowlStatsContainer = styled.div`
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

const PlayerRow = styled.tr`
  &:hover {
    background-color: #f5f9ff;
  }
  
  ${props => props.index % 2 === 0 && `
    background-color: #f8f9fa;
  `}
`;

const PlayerName = styled.div`
  font-weight: 600;
  color: #333;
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

const RecordPlayer = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
`;

const RecordTeam = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const InsightsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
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

const PerformanceContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const PerformanceCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const PerformanceTitle = styled.h3`
  margin: 0 0 20px;
  color: #004c93;
  font-size: 1.3rem;
  text-align: center;
`;

const PerformanceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const PerformanceItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const PerformanceStat = styled.div`
  font-weight: 600;
  color: #004c93;
`;

export default BowlStats;