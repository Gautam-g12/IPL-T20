import React from 'react';
import styled from 'styled-components';
import ButtonPlayoff from '../../small-comp/ButtonPlayoff';

const PointsTable = () => {
  const teamsData = [
    {
      id: 1,
      position: 1,
      name: "Gujarat Titans",
      shortName: "GT",
      played: 14,
      won: 10,
      lost: 4,
      noResult: 0,
      points: 20,
      nrr: "+0.316",
      remaining: 0,
      recentForm: ["W", "W", "L", "W", "W"],
      color: "#1B2133"
    },
    {
      id: 2,
      position: 2,
      name: "Rajasthan Royals",
      shortName: "RR",
      played: 14,
      won: 9,
      lost: 5,
      noResult: 0,
      points: 18,
      nrr: "+0.298",
      remaining: 0,
      recentForm: ["W", "W", "L", "W", "L"],
      color: "#EA1A85"
    },
    {
      id: 3,
      position: 3,
      name: "Lucknow Super Giants",
      shortName: "LSG",
      played: 14,
      won: 9,
      lost: 5,
      noResult: 0,
      points: 18,
      nrr: "+0.251",
      remaining: 0,
      recentForm: ["L", "W", "W", "L", "W"],
      color: "#D71920"
    },
    {
      id: 4,
      position: 4,
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      played: 14,
      won: 8,
      lost: 6,
      noResult: 0,
      points: 16,
      nrr: "+0.193",
      remaining: 0,
      recentForm: ["W", "L", "W", "L", "W"],
      color: "#EC1C24"
    },
    {
      id: 5,
      position: 5,
      name: "Delhi Capitals",
      shortName: "DC",
      played: 14,
      won: 7,
      lost: 7,
      noResult: 0,
      points: 14,
      nrr: "+0.204",
      remaining: 0,
      recentForm: ["L", "W", "L", "W", "L"],
      color: "#004C93"
    },
    {
      id: 6,
      position: 6,
      name: "Kolkata Knight Riders",
      shortName: "KKR",
      played: 14,
      won: 6,
      lost: 8,
      noResult: 0,
      points: 12,
      nrr: "+0.146",
      remaining: 0,
      recentForm: ["W", "L", "L", "W", "L"],
      color: "#3A225D"
    },
    {
      id: 7,
      position: 7,
      name: "Punjab Kings",
      shortName: "PBKS",
      played: 14,
      won: 6,
      lost: 8,
      noResult: 0,
      points: 12,
      nrr: "+0.126",
      remaining: 0,
      recentForm: ["L", "W", "L", "W", "L"],
      color: "#DD1F2D"
    },
    {
      id: 8,
      position: 8,
      name: "Sunrisers Hyderabad",
      shortName: "SRH",
      played: 14,
      won: 6,
      lost: 8,
      noResult: 0,
      points: 12,
      nrr: "-0.359",
      remaining: 0,
      recentForm: ["L", "W", "L", "L", "W"],
      color: "#FF822A"
    },
    {
      id: 9,
      position: 9,
      name: "Chennai Super Kings",
      shortName: "CSK",
      played: 14,
      won: 4,
      lost: 10,
      noResult: 0,
      points: 8,
      nrr: "-0.203",
      remaining: 0,
      recentForm: ["L", "L", "W", "L", "L"],
      color: "#F7E018"
    },
    {
      id: 10,
      position: 10,
      name: "Mumbai Indians",
      shortName: "MI",
      played: 14,
      won: 4,
      lost: 10,
      noResult: 0,
      points: 8,
      nrr: "-0.506",
      remaining: 0,
      recentForm: ["L", "L", "L", "W", "L"],
      color: "#004BA0"
    }
  ];

  return (
    <TableContainer>
      <TableHeader>
        <h1>IPL Points Table 2023</h1>
        <p>Standings after league stage</p>
      </TableHeader>
      
      <PointsTableWrapper>
        <Table>
          <thead>
            <tr>
              <th>Pos</th>
              <th>Team</th>
              <th>Played</th>
              <th>Won</th>
              <th>Lost</th>
              <th>NR</th>
              <th>Points</th>
              <th>NRR</th>
              <th>Remaining</th>
              <th>Recent Form</th>
            </tr>
          </thead>
          <tbody>
            {teamsData.map(team => (
              <TableRow key={team.id} position={team.position}>
                <td className="position">{team.position}</td>
                <td className="team-name">
                  <TeamLogo color={team.color}>
                    {team.shortName}
                  </TeamLogo>
                  {team.name}
                </td>
                <td>{team.played}</td>
                <td>{team.won}</td>
                <td>{team.lost}</td>
                <td>{team.noResult}</td>
                <td className="points">{team.points}</td>
                <td className={team.nrr.startsWith('+') ? 'nrr-positive' : 'nrr-negative'}>
                  {team.nrr}
                </td>
                <td>{team.remaining}</td>
                <td className="recent-form">
                  {team.recentForm.map((result, index) => (
                    <FormResult 
                      key={index} 
                      result={result}
                    >
                      {result}
                    </FormResult>
                  ))}
                </td>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </PointsTableWrapper>
      <TableFooter>
        <ButtonPlayoff />
        <p>NRR: Net Run Rate | NR: No Result</p>
        <p>Top 4 teams qualify for Playoffs</p>
      </TableFooter>
    </TableContainer>
  );
};

const TableContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background-color: #f8f9fa;
`;

const TableHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    font-size: 2.5rem;
    color: #004c93;
    margin-bottom: 10px;
  }
  
  p {
    font-size: 1.2rem;
    color: #555;
  }
`;

const PointsTableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: white;
  
  th {
    background-color: #004c93;
    color: white;
    padding: 15px;
    text-align: left;
    font-weight: 600;
    
    &:first-child {
      border-top-left-radius: 8px;
    }
    
    &:last-child {
      border-top-right-radius: 8px;
    }
  }
  
  td {
    padding: 15px;
    border-bottom: 1px solid #eee;
  }
`;

const TableRow = styled.tr`
  &:hover {
    background-color: #f5f9ff;
  }
  
  td.position {
    font-weight: bold;
    color: ${props => props.position <= 4 ? '#28a745' : '#dc3545'};
  }
  
  td.points {
    font-weight: bold;
    color: #004c93;
  }
  
  td.nrr-positive {
    color: #28a745;
    font-weight: 500;
  }
  
  td.nrr-negative {
    color: #dc3545;
    font-weight: 500;
  }
`;

const TeamLogo = styled.div`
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
  margin-right: 10px;
  vertical-align: middle;
`;

const FormResult = styled.span`
  display: inline-block;
  width: 24px;
  height: 24px;
  line-height: 24px;
  text-align: center;
  border-radius: 50%;
  margin-right: 5px;
  font-weight: bold;
  font-size: 12px;
  
  background-color: ${props => {
    switch(props.result) {
      case 'W': return '#28a745';
      case 'L': return '#dc3545';
      case 'T': return '#ffc107';
      default: return '#6c757d';
    }
  }};
  
  color: white;
`;

const TableFooter = styled.div`
  margin-top: 20px;
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  
  p {
    margin: 5px 0;
  }
`;

export default PointsTable;