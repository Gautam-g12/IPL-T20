import React, { useState } from 'react';
import styled from 'styled-components';

const Auction = () => {
  // Mega auction data
  const auctionInfo = {
    date: "December 23-25, 2024",
    location: "Jeddah, Saudi Arabia",
    totalPlayers: 1166,
    overseasPlayers: 214,
    cappedPlayers: 291,
    uncappedPlayers: 875,
    totalSlots: 87,
    pursePerTeam: "₹100 Crore",
    basePrice: "₹20 Lakhs",
    mostExpensive: "Mitchell Starc - ₹24.75 Crore",
    totalSpent: "₹467.85 Crore"
  };

  // Top buys from mega auction
  const topBuys = [
    {
      rank: 1,
      player: "Mitchell Starc",
      country: "Australia",
      role: "Bowler",
      team: "Mumbai Indians",
      price: "₹24.75 Crore",
      basePrice: "₹2 Crore",
      previousTeam: "Unsold"
    },
    {
      rank: 2,
      player: "Pat Cummins",
      country: "Australia",
      role: "Bowler",
      team: "Royal Challengers Bangalore",
      price: "₹20.50 Crore",
      basePrice: "₹2 Crore",
      previousTeam: "Sunrisers Hyderabad"
    },
    {
      rank: 3,
      player: "Harry Brook",
      country: "England",
      role: "Batter",
      team: "Delhi Capitals",
      price: "₹18.50 Crore",
      basePrice: "₹2 Crore",
      previousTeam: "Sunrisers Hyderabad"
    },
    {
      rank: 4,
      player: "Cameron Green",
      country: "Australia",
      role: "All-rounder",
      team: "Chennai Super Kings",
      price: "₹17.50 Crore",
      basePrice: "₹2 Crore",
      previousTeam: "Mumbai Indians"
    },
    {
      rank: 5,
      player: "Rachin Ravindra",
      country: "New Zealand",
      role: "All-rounder",
      team: "Chennai Super Kings",
      price: "₹16.50 Crore",
      basePrice: "₹50 Lakhs",
      previousTeam: "Unsold"
    }
  ];

  // Team-wise summary
  const teamSummary = [
    {
      team: "Mumbai Indians",
      color: "#004BA0",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹98.25 Crore",
      remaining: "₹1.75 Crore",
      overseas: 8,
      keyBuys: ["Mitchell Starc (₹24.75 Cr)", "Gerald Coetzee (₹5 Cr)", "Daryl Mitchell (₹3.5 Cr)"]
    },
    {
      team: "Chennai Super Kings",
      color: "#F7E018",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹96.50 Cr",
      remaining: "₹3.50 Cr",
      overseas: 8,
      keyBuys: ["Cameron Green (₹17.5 Cr)", "Rachin Ravindra (₹16.5 Cr)", "Shardul Thakur (₹4.2 Cr)"]
    },
    {
      team: "Royal Challengers Bangalore",
      color: "#EC1C24",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹94.75 Cr",
      remaining: "₹5.25 Cr",
      overseas: 8,
      keyBuys: ["Pat Cummins (₹20.5 Cr)", "Lockie Ferguson (₹10 Cr)", "Alzarri Joseph (₹5 Cr)"]
    },
    {
      team: "Delhi Capitals",
      color: "#004C93",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹93.25 Cr",
      remaining: "₹6.75 Cr",
      overseas: 8,
      keyBuys: ["Harry Brook (₹18.5 Cr)", "Jofra Archer (₹12.5 Cr)", "Rilee Rossouw (₹4.6 Cr)"]
    },
    {
      team: "Gujarat Titans",
      color: "#1B2133",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹91.50 Cr",
      remaining: "₹8.50 Cr",
      overseas: 8,
      keyBuys: ["Kane Williamson (₹8.25 Cr)", "Azmatullah Omarzai (₹2.6 Cr)", "Manav Suthar (₹20 Lakhs)"]
    },
    {
      team: "Kolkata Knight Riders",
      color: "#3A225D",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹89.75 Cr",
      remaining: "₹10.25 Cr",
      overseas: 8,
      keyBuys: ["Mitchell Santner (₹7.75 Cr)", "Phil Salt (₹5.5 Cr)", "Angkrish Raghuvanshi (₹20 Lakhs)"]
    },
    {
      team: "Rajasthan Royals",
      color: "#EA1A85",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹88.25 Cr",
      remaining: "₹11.75 Cr",
      overseas: 8,
      keyBuys: ["Rovman Powell (₹7.25 Cr)", "Nandre Burger (₹5 Cr)", "Tom Kohler-Cadmore (₹40 Lakhs)"]
    },
    {
      team: "Sunrisers Hyderabad",
      color: "#FF822A",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹87.50 Cr",
      remaining: "₹12.50 Cr",
      overseas: 8,
      keyBuys: ["Travis Head (₹6.8 Cr)", "Wanindu Hasaranga (₹5.25 Cr)", "Nitish Kumar Reddy (₹20 Lakhs)"]
    },
    {
      team: "Lucknow Super Giants",
      color: "#D71920",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹86.75 Cr",
      remaining: "₹13.25 Cr",
      overseas: 8,
      keyBuys: ["David Miller (₹7.5 Cr)", "Noor Ahmad (₹5 Cr)", "Arshin Kulkarni (₹20 Lakhs)"]
    },
    {
      team: "Punjab Kings",
      color: "#DD1F2D",
      slots: 25,
      purse: "₹100 Crore",
      spent: "₹85.25 Cr",
      remaining: "₹14.75 Cr",
      overseas: 8,
      keyBuys: ["Chris Woakes (₹4.2 Cr)", "Harshal Patel (₹11.75 Cr)", "Vishwanath Pratap Singh (₹20 Lakhs)"]
    }
  ];

  // Mid-season transfers
  const midSeasonTransfers = [
    {
      player: "Jason Roy",
      role: "Batter",
      from: "Kolkata Knight Riders",
      to: "Delhi Capitals",
      date: "April 15, 2025",
      reason: "Mutual consent"
    },
    {
      player: "Shardul Thakur",
      role: "All-rounder",
      from: "Delhi Capitals",
      to: "Chennai Super Kings",
      date: "April 18, 2025",
      reason: "Team requirements"
    },
    {
      player: "Mohammed Siraj",
      role: "Bowler",
      from: "Royal Challengers Bangalore",
      to: "Mumbai Indians",
      date: "April 20, 2025",
      reason: "Strategic swap"
    },
    {
      player: "Rahul Tewatia",
      role: "All-rounder",
      from: "Gujarat Titans",
      to: "Rajasthan Royals",
      date: "April 22, 2025",
      reason: "Player preference"
    },
    {
      player: "Shahbaz Ahmed",
      role: "All-rounder",
      from: "Royal Challengers Bangalore",
      to: "Sunrisers Hyderabad",
      date: "April 25, 2025",
      reason: "Team balance"
    }
  ];

  // Notable moments
  const notableMoments = [
    {
      title: "Starc Becomes Most Expensive Player",
      description: "Australian pacer Mitchell Starc became the most expensive player in IPL history, bought by Mumbai Indians for ₹24.75 crore.",
      highlight: "Record-breaking bid"
    },
    {
      title: "Uncapped Players Shine",
      description: "Several uncapped Indian players fetched high prices, with Angkrish Raghuvanshi and Nitish Kumar Reddy being notable picks.",
      highlight: "Talent discovery"
    },
    {
      title: "All-rounders in Demand",
      description: "Teams showed strong preference for all-rounders, with Cameron Green and Rachin Ravindra among the top buys.",
      highlight: "Versatility valued"
    },
    {
      title: "Mid-season Shuffle",
      description: "5 players were transferred mid-season, the highest number in IPL history, as teams looked to balance their squads.",
      highlight: "Strategic moves"
    }
  ];

  // State for active tab
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <AuctionContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Mega Auction</HeroTitle>
          <HeroSubtitle>The Biggest Cricket Auction in History</HeroSubtitle>
          <HeroDescription>
            Relive the excitement of the IPL 2025 mega auction where teams battled to build their dream squads
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Auction Overview</SectionTitle>
        <AuctionInfoGrid>
          <InfoCard>
            <InfoLabel>Date</InfoLabel>
            <InfoValue>{auctionInfo.date}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Location</InfoLabel>
            <InfoValue>{auctionInfo.location}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Total Players</InfoLabel>
            <InfoValue>{auctionInfo.totalPlayers}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Overseas Players</InfoLabel>
            <InfoValue>{auctionInfo.overseasPlayers}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Total Slots</InfoLabel>
            <InfoValue>{auctionInfo.totalSlots}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Purse Per Team</InfoLabel>
            <InfoValue>{auctionInfo.pursePerTeam}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Base Price</InfoLabel>
            <InfoValue>{auctionInfo.basePrice}</InfoValue>
          </InfoCard>
          <InfoCard>
            <InfoLabel>Total Spent</InfoLabel>
            <InfoValue>{auctionInfo.totalSpent}</InfoValue>
          </InfoCard>
        </AuctionInfoGrid>
      </Section>

      <Section>
        <SectionTitle>Auction Highlights</SectionTitle>
        <TabContainer>
          <TabButtons>
            <TabButton 
              active={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </TabButton>
            <TabButton 
              active={activeTab === 'topBuys'} 
              onClick={() => setActiveTab('topBuys')}
            >
              Top Buys
            </TabButton>
            <TabButton 
              active={activeTab === 'teams'} 
              onClick={() => setActiveTab('teams')}
            >
              Team Summary
            </TabButton>
            <TabButton 
              active={activeTab === 'transfers'} 
              onClick={() => setActiveTab('transfers')}
            >
              Mid-Season Transfers
            </TabButton>
          </TabButtons>

          <TabContent>
            {activeTab === 'overview' && (
              <div>
                <OverviewGrid>
                  <OverviewCard>
                    <OverviewTitle>Player Categories</OverviewTitle>
                    <CategoryList>
                      <CategoryItem>
                        <CategoryName>Capped Players</CategoryName>
                        <CategoryValue>{auctionInfo.cappedPlayers}</CategoryValue>
                      </CategoryItem>
                      <CategoryItem>
                        <CategoryName>Uncapped Players</CategoryName>
                        <CategoryValue>{auctionInfo.uncappedPlayers}</CategoryValue>
                      </CategoryItem>
                      <CategoryItem>
                        <CategoryName>Overseas Players</CategoryName>
                        <CategoryValue>{auctionInfo.overseasPlayers}</CategoryValue>
                      </CategoryItem>
                    </CategoryList>
                  </OverviewCard>
                  
                  <OverviewCard>
                    <OverviewTitle>Auction Process</OverviewTitle>
                    <ProcessList>
                      <ProcessItem>
                        <ProcessNumber>1</ProcessNumber>
                        <ProcessText>Accelerated auction for marquee players</ProcessText>
                      </ProcessItem>
                      <ProcessItem>
                        <ProcessNumber>2</ProcessNumber>
                        <ProcessText>Set 1: Capped players</ProcessText>
                      </ProcessItem>
                      <ProcessItem>
                        <ProcessNumber>3</ProcessNumber>
                        <ProcessText>Set 2: Uncapped players</ProcessText>
                      </ProcessItem>
                      <ProcessItem>
                        <ProcessNumber>4</ProcessNumber>
                        <ProcessText>Set 3: Overseas players</ProcessText>
                      </ProcessItem>
                    </ProcessList>
                  </OverviewCard>
                </OverviewGrid>

                <NotableMomentsSection>
                  <MomentsTitle>Notable Moments</MomentsTitle>
                  <MomentsGrid>
                    {notableMoments.map((moment, index) => (
                      <MomentCard key={index}>
                        <MomentHighlight>{moment.highlight}</MomentHighlight>
                        <MomentTitle>{moment.title}</MomentTitle>
                        <MomentDescription>{moment.description}</MomentDescription>
                      </MomentCard>
                    ))}
                  </MomentsGrid>
                </NotableMomentsSection>
              </div>
            )}

            {activeTab === 'topBuys' && (
              <TopBuysTable>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>Country</th>
                    <th>Role</th>
                    <th>Team</th>
                    <th>Price</th>
                    <th>Base Price</th>
                    <th>Previous Team</th>
                  </tr>
                </thead>
                <tbody>
                  {topBuys.map((player, index) => (
                    <PlayerRow key={index}>
                      <td className="rank">{player.rank}</td>
                      <td className="player">{player.player}</td>
                      <td>{player.country}</td>
                      <td>{player.role}</td>
                      <td className="team">{player.team}</td>
                      <td className="price">{player.price}</td>
                      <td>{player.basePrice}</td>
                      <td>{player.previousTeam}</td>
                    </PlayerRow>
                  ))}
                </tbody>
              </TopBuysTable>
            )}

            {activeTab === 'teams' && (
              <TeamSummaryGrid>
                {teamSummary.map((team, index) => (
                  <TeamCard key={index}>
                    <TeamHeader color={team.color}>
                      <TeamName>{team.team}</TeamName>
                      <TeamSlots>{team.slots} Slots</TeamSlots>
                    </TeamHeader>
                    <TeamContent>
                      <TeamStat>
                        <StatLabel>Purse</StatLabel>
                        <StatValue>{team.purse}</StatValue>
                      </TeamStat>
                      <TeamStat>
                        <StatLabel>Spent</StatLabel>
                        <StatValue>{team.spent}</StatValue>
                      </TeamStat>
                      <TeamStat>
                        <StatLabel>Remaining</StatLabel>
                        <StatValue>{team.remaining}</StatValue>
                      </TeamStat>
                      <TeamStat>
                        <StatLabel>Overseas</StatLabel>
                        <StatValue>{team.overseas}/8</StatValue>
                      </TeamStat>
                      <KeyBuys>
                        <BuysTitle>Key Buys</BuysTitle>
                        {team.keyBuys.map((buy, idx) => (
                          <BuyItem key={idx}>{buy}</BuyItem>
                        ))}
                      </KeyBuys>
                    </TeamContent>
                  </TeamCard>
                ))}
              </TeamSummaryGrid>
            )}

            {activeTab === 'transfers' && (
              <TransfersTable>
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Role</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Date</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {midSeasonTransfers.map((transfer, index) => (
                    <TransferRow key={index}>
                      <td className="player">{transfer.player}</td>
                      <td>{transfer.role}</td>
                      <td className="from">{transfer.from}</td>
                      <td className="to">{transfer.to}</td>
                      <td>{transfer.date}</td>
                      <td>{transfer.reason}</td>
                    </TransferRow>
                  ))}
                </tbody>
              </TransfersTable>
            )}
          </TabContent>
        </TabContainer>
      </Section>

      <Section>
        <SectionTitle>Auction Statistics</SectionTitle>
        <StatsGrid>
          <StatCard>
            <StatIcon>🏏</StatIcon>
            <StatNumber>87</StatNumber>
            <StatLabel>Players Sold</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>💰</StatIcon>
            <StatNumber>₹467.85 Cr</StatNumber>
            <StatLabel>Total Money Spent</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>🌍</StatIcon>
            <StatNumber>70</StatNumber>
            <StatLabel>Overseas Players Sold</StatLabel>
          </StatCard>
          <StatCard>
            <StatIcon>🇮🇳</StatIcon>
            <StatNumber>17</StatNumber>
            <StatLabel>Uncapped Players Above ₹1 Cr</StatLabel>
          </StatCard>
        </StatsGrid>
      </Section>
    </AuctionContainer>
  );
};

const AuctionContainer = styled.div`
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

const AuctionInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 60px;
`;

const InfoCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const InfoLabel = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
`;

const InfoValue = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #004c93;
`;

const TabContainer = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const TabButtons = styled.div`
  display: flex;
  background-color: #f8f9fa;
`;

const TabButton = styled.button`
  flex: 1;
  padding: 15px 20px;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  color: ${props => props.active ? '#004c93' : '#666'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #f0f0f0;
  }
  
  ${props => props.active && `
    background-color: white;
    border-bottom: 3px solid #ffcc00;
  `}
`;

const TabContent = styled.div`
  padding: 30px;
`;

const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
`;

const OverviewCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 15px;
  padding: 25px;
`;

const OverviewTitle = styled.h3`
  margin: 0 0 20px;
  color: #004c93;
  font-size: 1.3rem;
`;

const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const CategoryItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CategoryName = styled.div`
  color: #333;
`;

const CategoryValue = styled.div`
  font-weight: bold;
  color: #004c93;
`;

const ProcessList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ProcessItem = styled.div`
  display: flex;
  align-items: center;
`;

const ProcessNumber = styled.div`
  width: 30px;
  height: 30px;
  background-color: #004c93;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 15px;
`;

const ProcessText = styled.div`
  color: #333;
`;

const NotableMomentsSection = styled.div``;

const MomentsTitle = styled.h3`
  margin: 0 0 20px;
  color: #004c93;
  font-size: 1.3rem;
`;

const MomentsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const MomentCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 15px;
  padding: 20px;
  border-left: 4px solid #ffcc00;
`;

const MomentHighlight = styled.div`
  font-size: 0.9rem;
  color: #ffcc00;
  font-weight: bold;
  margin-bottom: 10px;
`;

const MomentTitle = styled.h4`
  margin: 0 0 10px;
  color: #333;
`;

const MomentDescription = styled.p`
  margin: 0;
  color: #666;
  line-height: 1.5;
`;

const TopBuysTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #004c93;
    color: white;
    padding: 15px;
    text-align: left;
    font-weight: 600;
  }
  
  td {
    padding: 15px;
    border-bottom: 1px solid #eee;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tr:hover {
    background-color: #f5f9ff;
  }
`;

const PlayerRow = styled.tr`
  .rank {
    font-weight: bold;
    color: #004c93;
  }
  
  .player {
    font-weight: 600;
    color: #333;
  }
  
  .team {
    font-weight: 500;
  }
  
  .price {
    font-weight: bold;
    color: #28a745;
  }
`;

const TeamSummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const TeamCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const TeamHeader = styled.div`
  background-color: ${props => props.color || '#004c93'};
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TeamName = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
`;

const TeamSlots = styled.div`
  background-color: rgba(255, 255, 255, 0.2);
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
`;

const TeamContent = styled.div`
  padding: 20px;
`;

const TeamStat = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
`;

const StatDescription = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const StatValue = styled.div`
  font-weight: bold;
  color: #333;
`;

const KeyBuys = styled.div`
  margin-top: 15px;
`;

const BuysTitle = styled.div`
  font-weight: 600;
  color: #004c93;
  margin-bottom: 10px;
`;

const BuyItem = styled.div`
  padding: 5px 0;
  color: #555;
  font-size: 0.9rem;
`;

const TransfersTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th {
    background-color: #004c93;
    color: white;
    padding: 15px;
    text-align: left;
    font-weight: 600;
  }
  
  td {
    padding: 15px;
    border-bottom: 1px solid #eee;
  }
  
  tr:last-child td {
    border-bottom: none;
  }
  
  tr:hover {
    background-color: #f5f9ff;
  }
`;

const TransferRow = styled.tr`
  .player {
    font-weight: 600;
    color: #333;
  }
  
  .from {
    color: #dc3545;
  }
  
  .to {
    color: #28a745;
  }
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

export default Auction;