import React, { useState } from 'react';
import styled from 'styled-components';

const BatStats = () => {
  // Batting statistics data
  const battingStats = [
    {
      rank: 1,
      player: "Virat Kohli",
      team: "Royal Challengers Bangalore",
      matches: 14,
      innings: 14,
      runs: 741,
      average: 61.75,
      strikeRate: 154.48,
      hundreds: 3,
      fifties: 5,
      fours: 58,
      sixes: 36,
      highest: 113
    },
    {
      rank: 2,
      player: "Shubman Gill",
      team: "Gujarat Titans",
      matches: 14,
      innings: 14,
      runs: 680,
      average: 56.66,
      strikeRate: 142.85,
      hundreds: 2,
      fifties: 4,
      fours: 62,
      sixes: 28,
      highest: 129
    },
    {
      rank: 3,
      player: "Faf du Plessis",
      team: "Royal Challengers Bangalore",
      matches: 14,
      innings: 14,
      runs: 645,
      average: 53.75,
      strikeRate: 148.27,
      hundreds: 1,
      fifties: 5,
      fours: 49,
      sixes: 32,
      highest: 103
    },
    {
      rank: 4,
      player: "KL Rahul",
      team: "Lucknow Super Giants",
      matches: 14,
      innings: 14,
      runs: 612,
      average: 51.00,
      strikeRate: 139.77,
      hundreds: 1,
      fifties: 5,
      fours: 54,
      sixes: 29,
      highest: 103
    },
    {
      rank: 5,
      player: "Rohit Sharma",
      team: "Mumbai Indians",
      matches: 14,
      innings: 14,
      runs: 598,
      average: 49.83,
      strikeRate: 142.89,
      hundreds: 1,
      fifties: 4,
      fours: 61,
      sixes: 31,
      highest: 101
    },
    {
      rank: 6,
      player: "David Warner",
      team: "Delhi Capitals",
      matches: 14,
      innings: 14,
      runs: 572,
      average: 47.66,
      strikeRate: 151.58,
      hundreds: 1,
      fifties: 4,
      fours: 63,
      sixes: 24,
      highest: 109
    },
    {
      rank: 7,
      player: "Suryakumar Yadav",
      team: "Mumbai Indians",
      matches: 14,
      innings: 14,
      runs: 555,
      average: 46.25,
      strikeRate: 186.55,
      hundreds: 1,
      fifties: 4,
      fours: 41,
      sixes: 36,
      highest: 112
    },
    {
      rank: 8,
      player: "Jos Buttler",
      team: "Rajasthan Royals",
      matches: 14,
      innings: 14,
      runs: 542,
      average: 45.16,
      strikeRate: 162.28,
      hundreds: 1,
      fifties: 3,
      fours: 48,
      sixes: 33,
      highest: 104
    },
    {
      rank: 9,
      player: "Shikhar Dhawan",
      team: "Punjab Kings",
      matches: 14,
      innings: 14,
      runs: 518,
      average: 43.16,
      strikeRate: 136.49,
      hundreds: 0,
      fifties: 5,
      fours: 67,
      sixes: 18,
      highest: 86
    },
    {
      rank: 10,
      player: "Ruturaj Gaikwad",
      team: "Chennai Super Kings",
      matches: 14,
      innings: 14,
      runs: 496,
      average: 41.33,
      strikeRate: 147.18,
      hundreds: 0,
      fifties: 4,
      fours: 52,
      sixes: 23,
      highest: 92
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
    const sortableData = [...battingStats];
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
    "Royal Challengers Bangalore": "#EC1C24",
    "Gujarat Titans": "#1B2133",
    "Lucknow Super Giants": "#D71920",
    "Mumbai Indians": "#004BA0",
    "Delhi Capitals": "#004C93",
    "Rajasthan Royals": "#EA1A85",
    "Punjab Kings": "#DD1F2D",
    "Chennai Super Kings": "#F7E018"
  };

  return (
    <BatStatsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Batting Statistics</HeroTitle>
          <HeroSubtitle>Top Run Scorers & Performance Metrics</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <Section>
        <StatsHeader>
          <SectionTitle>Batting Leaders</SectionTitle>
          <StatsDescription>
            Comprehensive batting statistics from IPL 2025 season featuring the top performers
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
                <SortableHeader onClick={() => requestSort('runs')}>
                  Runs {sortConfig.key === 'runs' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('average')}>
                  Avg {sortConfig.key === 'average' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('strikeRate')}>
                  SR {sortConfig.key === 'strikeRate' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('hundreds')}>
                  100s {sortConfig.key === 'hundreds' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('fifties')}>
                  50s {sortConfig.key === 'fifties' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('fours')}>
                  4s {sortConfig.key === 'fours' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                </SortableHeader>
                <SortableHeader onClick={() => requestSort('sixes')}>
                  6s {sortConfig.key === 'sixes' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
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
                  <td className="runs">{player.runs}</td>
                  <td className="average">{player.average}</td>
                  <td className="strike-rate">{player.strikeRate}</td>
                  <td className="hundreds">{player.hundreds}</td>
                  <td className="fifties">{player.fifties}</td>
                  <td className="fours">{player.fours}</td>
                  <td className="sixes">{player.sixes}</td>
                </PlayerRow>
              ))}
            </tbody>
          </StatsTable>
        </StatsTableContainer>
      </Section>

      <Section>
        <SectionTitle>Batting Records & Milestones</SectionTitle>
        <RecordsGrid>
          <RecordCard>
            <RecordTitle>Most Runs</RecordTitle>
            <RecordValue>741</RecordValue>
            <RecordPlayer>Virat Kohli</RecordPlayer>
            <RecordTeam>RCB</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Highest Score</RecordTitle>
            <RecordValue>129</RecordValue>
            <RecordPlayer>Shubman Gill</RecordPlayer>
            <RecordTeam>GT</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Best Strike Rate</RecordTitle>
            <RecordValue>186.55</RecordValue>
            <RecordPlayer>Suryakumar Yadav</RecordPlayer>
            <RecordTeam>MI</RecordTeam>
          </RecordCard>
          <RecordCard>
            <RecordTitle>Most Sixes</RecordTitle>
            <RecordValue>36</RecordValue>
            <RecordPlayer>Virat Kohli</RecordPlayer>
            <RecordTeam>RCB</RecordTeam>
          </RecordCard>
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Statistical Insights</SectionTitle>
        <InsightsContainer>
          <InsightCard>
            <InsightIcon>🏏</InsightIcon>
            <InsightTitle>Run Scoring Trends</InsightTitle>
            <InsightDescription>
              The 2025 season saw a significant increase in run scoring with 5 players crossing the 600-run mark, 
              compared to just 3 in the previous season.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>📈</InsightIcon>
            <InsightTitle>Strike Rate Revolution</InsightTitle>
            <InsightDescription>
              Batters maintained an average strike rate of 147.85, the highest in IPL history, 
              reflecting the aggressive approach in T20 cricket.
            </InsightDescription>
          </InsightCard>
          <InsightCard>
            <InsightIcon>🎯</InsightIcon>
            <InsightTitle>Consistency Matters</InsightTitle>
            <InsightDescription>
              Top 5 run-scorers all maintained an average above 45, highlighting the importance of 
              consistency in the modern game.
            </InsightDescription>
          </InsightCard>
        </InsightsContainer>
      </Section>
    </BatStatsContainer>
  );
};

const BatStatsContainer = styled.div`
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

export default BatStats;