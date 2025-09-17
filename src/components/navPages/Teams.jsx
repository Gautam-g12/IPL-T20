import React from 'react';
import styled from 'styled-components';

const Teams = () => {
  const teams = [
    {
      id: 1,
      name: "Chennai Super Kings",
      shortName: "CSK",
      color: "#FF930F",
      founded: 2008,
      captain: "Ruturaj Gaikwad",
      starPlayer: "MS Dhoni",
      coach: "Stephen Fleming",
      titles: 5,
      description: "The Greatest IPL team known for their consistency and strongest fan base.",
      logo: "./logos/CSK.png"
    },
    {
      id: 2,
      name: "Delhi Capitals",
      shortName: "DC",
      color: "#004C93",
      founded: 2008,
      captain: "Axar Patel",
      starPlayer: "KL Rahul",
      coach: "Hemang Badani",
      titles: 0,
      description: "Formerly Delhi Daredevils, rebranded in 2019 with a new identity and approach.",
      logo: "./logos/DC.jpg"
    },
    {
      id: 3,
      name: "Gujarat Titans",
      shortName: "GT",
      color: "#1B2133",
      founded: 2022,
      captain: "Shubman Gill",
      starPlayer: "Josh Butler",
      coach: "Ashish Nehra",
      titles: 1,
      description: "The newest franchise that won the title in their debut season in 2022.",
      logo: "./logos/GT.png"
    },
    {
      id: 4,
      name: "Kolkata Knight Riders",
      shortName: "KKR",
      color: "#3A225D",
      founded: 2008,
      captain: "Nitish Rana",
      starPlayer: "Andre Russell",
      coach: "Chandrakant Pandit",
      titles: 2,
      description: "Known for their passionate fan base and celebrity co-owners.",
      logo: "./logos/KKR.png"
    },
    {
      id: 5,
      name: "Lucknow Super Giants",
      shortName: "LSG",
      color: "#D71920",
      founded: 2022,
      captain: "Rishabh Pant",
      starPlayer: "Nicholas Pooran",
      coach: "Justin Langer",
      titles: 0,
      description: "One of the two new franchises added in 2022 with a strong squad.",
      logo: "./logos/LSG.png"
    },
    {
      id: 6,
      name: "Mumbai Indians",
      shortName: "MI",
      color: "#004BA0",
      founded: 2008,
      captain: "Hardik Pandya", 
      starPlayer: "Rohit Sharma",
      coach: "Mahela Jayawardene",
      titles: 5,
      description: "The most successful IPL team with a record 5 championship titles.",
      logo: "./logos/MI.png"
    },
    {
      id: 7,
      name: "Punjab Kings",
      shortName: "PBKS",
      color: "#DD1F2D",
      founded: 2008,
      captain: "Shreyas Iyer",
        starPlayer: "Arshdeep Singh",
      coach: "Ricky Ponting",
      titles: 0,
      description: "Formerly Kings XI Punjab, known for their aggressive style of play.",
      logo: "./logos/PBKS.png"
    },
    {
      id: 8,
      name: "Rajasthan Royals",
      shortName: "RR",
      color: "#EA1A85",
      founded: 2008,
      captain: "Sanju Samson",
        starPlayer: "Yashasvi Jaiswal",
      coach: "Rahul Dravid",
      titles: 1,
      description: "The inaugural IPL champions known for finding underrated talent.",
      logo: "./logos/RR.png"
    },
    {
      id: 9,
      name: "Royal Challengers Bangalore",
      shortName: "RCB",
      color: "#EC1C24",
      founded: 2008,
      captain: "Rajat Patidar",
        starPlayer: "Virat Kohli",
      coach: "Andy Flower",
      titles: 1,
      description: "Known for their star-studded lineup and massive fan following despite no titles.",
      logo: "./logos/RCB.png"
    },
    {
      id: 10,
      name: "Sunrisers Hyderabad",
      shortName: "SRH",
      color: "#FF822A",
      founded: 2012,
      captain: "Pat Cummins",
        starPlayer: "Abhishek Sharma",
      coach: "Daniel Vettori",
      titles: 1,
      description: "Known for their strong bowling attack and consistent performances.",
      logo: "./logos/SRH.png"
    }
  ];

  return (
    <TeamsContainer>
      <TeamsHeader>
        <h1>IPL Teams</h1>
        <p>Meet the 10 franchises competing in the Indian Premier League</p>
      </TeamsHeader>
      
      <TeamsGrid>
        {teams.map(team => (
          <TeamCard key={team.id} color={team.color}>
            <TeamLogo>
              <img src={team.logo} alt={`${team.name} logo`} />
            </TeamLogo>
            <TeamInfo>
              <h2>{team.name}</h2>
              <div className="team-meta">
                <span className="short-name">{team.shortName}</span>
                <span className="founded">Est. {team.founded}</span>
              </div>
              <p>{team.description}</p>
              <TeamDetails>
                <div className="detail">
                  <span className="label">Captain:</span>
                  <span>{team.captain}</span>
                </div>
                {team.starPlayer && (
                <div className="detail">
                  <span className="label">Icon:</span>  
                    <span>{team.starPlayer}</span>
                </div>
                )}
                <div className="detail">
                  <span className="label">Coach:</span>
                  <span>{team.coach}</span>
                </div>
                <div className="detail">
                  <span className="label">Titles:</span>
                  <span>{team.titles}</span>
                </div>
              </TeamDetails>
              <ViewButton color={team.color}>View Details</ViewButton>
            </TeamInfo>
          </TeamCard>
        ))}
      </TeamsGrid>
    </TeamsContainer>
  );
};

const TeamsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  background-color: #f8f9fa;
`;

const TeamsHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
  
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

const TeamsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const TeamCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
  
  border-top: 5px solid ${props => props.color || '#004c93'};
`;

const TeamLogo = styled.div`
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  
  img {
    max-height: 80px;
    max-width: 80%;
    object-fit: contain;
  }
`;

const TeamInfo = styled.div`
  padding: 20px;
  
  h2 {
    font-size: 1.5rem;
    margin: 0 0 10px;
    color: #333;
  }
  
  .team-meta {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
    
    .short-name {
      font-weight: bold;
      color: ${props => props.color || '#004c93'};
    }
    
    .founded {
      color: #666;
      font-size: 0.9rem;
    }
  }
  
  p {
    color: #555;
    margin-bottom: 20px;
    line-height: 1.5;
  }
`;

const TeamDetails = styled.div`
  margin-bottom: 20px;
  
  .detail {
    display: flex;
    margin-bottom: 8px;
    
    .label {
      font-weight: bold;
      width: 80px;
      color: #555;
    }
    
    span:last-child {
      color: #333;
    }
  }
`;

const ViewButton = styled.button`
  width: 100%;
  padding: 10px;
  background-color: ${props => props.color || '#004c93'};
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: ${props => props.color ? `${props.color}dd` : '#003670'};
  }
`;

export default Teams;