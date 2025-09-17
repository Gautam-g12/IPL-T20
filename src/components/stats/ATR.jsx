import React from 'react';
import styled from 'styled-components';

const ATR = () => {
  // Batting Records
  const battingRecords = [
    {
      title: "Most Runs",
      records: [
        { player: "Virat Kohli", team: "RCB", value: "7,263", seasons: "2008-2025" },
        { player: "Shikhar Dhawan", team: "Various", value: "6,764", seasons: "2008-2025" },
        { player: "Rohit Sharma", team: "MI", value: "6,211", seasons: "2008-2025" },
        { player: "David Warner", team: "SRH/DC", value: "6,141", seasons: "2009-2025" },
        { player: "AB de Villiers", team: "RCB", value: "5,162", seasons: "2011-2021" }
      ]
    },
    {
      title: "Highest Individual Score",
      records: [
        { player: "Chris Gayle", team: "RCB", value: "175*", match: "vs PWI, 2013" },
        { player: "AB de Villiers", team: "RCB", value: "133*", match: "vs MI, 2015" },
        { player: "Chris Gayle", team: "RCB", value: "128", match: "vs DD, 2012" },
        { player: "David Warner", team: "SRH", value: "126", match: "vs KKR, 2017" },
        { player: "KL Rahul", team: "KXIP", value: "132*", match: "vs RCB, 2020" }
      ]
    },
    {
      title: "Most Centuries",
      records: [
        { player: "Virat Kohli", team: "RCB", value: "7" },
        { player: "Chris Gayle", team: "Various", value: "6" },
        { player: "Jos Buttler", team: "RR", value: "5" },
        { player: "David Warner", team: "SRH/DC", value: "4" },
        { player: "Shane Watson", team: "Various", value: "4" }
      ]
    },
    {
      title: "Most Sixes",
      records: [
        { player: "Chris Gayle", team: "Various", value: "357" },
        { player: "AB de Villiers", team: "RCB", value: "251" },
        { player: "MS Dhoni", team: "CSK", value: "239" },
        { player: "Rohit Sharma", team: "MI", value: "234" },
        { player: "Kieron Pollard", team: "MI", value: "223" }
      ]
    }
  ];

  // Bowling Records
  const bowlingRecords = [
    {
      title: "Most Wickets",
      records: [
        { player: "Dwayne Bravo", team: "Various", value: "183", seasons: "2008-2022" },
        { player: "Yuzvendra Chahal", team: "Various", value: "187", seasons: "2013-2025" },
        { player: "Lasith Malinga", team: "MI", value: "170", seasons: "2009-2019" },
        { player: "Amit Mishra", team: "Various", value: "166", seasons: "2008-2021" },
        { player: "Piyush Chawla", team: "Various", value: "157", seasons: "2008-2023" }
      ]
    },
    {
      title: "Best Bowling Figures",
      records: [
        { player: "Alzarri Joseph", team: "MI", value: "6/12", match: "vs SRH, 2019" },
        { player: "Sohail Tanvir", team: "RR", value: "6/14", match: "vs CSK, 2008" },
        { player: "Adam Zampa", team: "RPS", value: "6/19", match: "vs GL, 2016" },
        { player: "Anil Kumble", team: "RCB", value: "5/5", match: "vs RR, 2009" },
        { player: "Andrew Tye", team: "GL", value: "5/17", match: "vs RPS, 2017" }
      ]
    },
    {
      title: "Most Four-Wicket Hauls",
      records: [
        { player: "Yuzvendra Chahal", team: "Various", value: "10" },
        { player: "Sunil Narine", team: "KKR", value: "9" },
        { player: "Amit Mishra", team: "Various", value: "8" },
        { player: "Lasith Malinga", team: "MI", value: "8" },
        { player: "Dwayne Bravo", team: "Various", value: "8" }
      ]
    },
    {
      title: "Best Economy Rate (Min 100 overs)",
      records: [
        { player: "Sunil Narine", team: "KKR", value: "6.73" },
        { player: "Anil Kumble", team: "RCB", value: "6.79" },
        { player: "Dale Steyn", team: "Various", value: "6.87" },
        { player: "Rashid Khan", team: "SRH/GT", value: "6.92" },
        { player: "Mitchell McClenaghan", team: "MI", value: "7.02" }
      ]
    }
  ];

  // Team Records
  const teamRecords = [
    {
      title: "Highest Team Total",
      records: [
        { team: "Royal Challengers Bangalore", value: "263/5", opponent: "Pune Warriors", season: "2013" },
        { team: "Kolkata Knight Riders", value: "245/6", opponent: "Kings XI Punjab", season: "2024" },
        { team: "Chennai Super Kings", value: "246/5", opponent: "Rajasthan Royals", season: "2025" },
        { team: "Mumbai Indians", value: "235/9", opponent: "Delhi Capitals", season: "2024" },
        { team: "Sunrisers Hyderabad", value: "231/2", opponent: "Royal Challengers Bangalore", season: "2024" }
      ]
    },
    {
      title: "Lowest Team Total",
      records: [
          { team: "Royal Challengers Bangalore", value: "49", opponent: "Kolkata Knight Riders", season: "2017" },
          { team: "Rajasthan Royals", value: "58", opponent: "Royal Challengers Bangalore", season: "2009" },
        { team: "Kolkata Knight Riders", value: "62", opponent: "Mumbai Indians", season: "2017" },
        { team: "Delhi Capitals", value: "66", opponent: "Mumbai Indians", season: "2017" },
        { team: "Delhi Daredevils", value: "67", opponent: "Mumbai Indians", season: "2011" }
      ]
    },
    {
      title: "Most Titles",
      records: [
        { team: "Mumbai Indians", value: "5", years: "2013, 2015, 2017, 2019, 2020" },
        { team: "Chennai Super Kings", value: "5", years: "2010, 2011, 2018, 2021, 2023" },
        { team: "Kolkata Knight Riders", value: "2", years: "2012, 2014" },
        { team: "Rajasthan Royals", value: "1", years: "2008" },
        { team: "Deccan Chargers", value: "1", years: "2009" }
      ]
    },
    {
      title: "Longest Winning Streak",
      records: [
        { team: "Kolkata Knight Riders", value: "10", season: "2014" },
        { team: "Mumbai Indians", value: "9", season: "2020" },
        { team: "Chennai Super Kings", value: "7", season: "2021" },
        { team: "Royal Challengers Bangalore", value: "7", season: "2011" },
        { team: "Mumbai Indians", value: "6", season: "2013" }
      ]
    }
  ];

  // Fielding Records
  const fieldingRecords = [
    {
      title: "Most Catches",
      records: [
        { player: "Suresh Raina", team: "CSK", value: "109" },
        { player: "AB de Villiers", team: "RCB", value: "102" },
        { player: "Kieron Pollard", team: "MI", value: "98" },
        { player: "Rohit Sharma", team: "MI", value: "95" },
        { player: "Dinesh Karthik", team: "Various", value: "92" }
      ]
    },
    {
      title: "Most Dismissals by Wicket-Keeper",
      records: [
        { player: "MS Dhoni", team: "CSK", value: "168" },
        { player: "Dinesh Karthik", team: "Various", value: "152" },
        { player: "Robin Uthappa", team: "Various", value: "132" },
        { player: "Parthiv Patel", team: "Various", value: "128" },
        { player: "Wriddhiman Saha", team: "Various", value: "102" }
      ]
    },
    {
      title: "Most Run Outs",
      records: [
        { player: "MS Dhoni", team: "CSK", value: "39" },
        { player: "Ravindra Jadeja", team: "CSK", value: "34" },
        { player: "Virat Kohli", team: "RCB", value: "32" },
        { player: "Rohit Sharma", team: "MI", value: "30" },
        { player: "Suresh Raina", team: "CSK", value: "28" }
      ]
    }
  ];

  // Milestone Records
  const milestoneRecords = [
    {
      title: "Fastest Century",
      records: [
        { player: "Chris Gayle", team: "RCB", value: "30 balls", match: "vs PWI, 2013" },
        { player: "David Miller", team: "KXIP", value: "38 balls", match: "vs RCB, 2013" },
        { player: "AB de Villiers", team: "RCB", value: "43 balls", match: "vs GL, 2016" },
        { player: "Yusuf Pathan", team: "KKR", value: "37 balls", match: "vs MI, 2010" },
        { player: "Adam Gilchrist", team: "DCH", value: "42 balls", match: "vs MI, 2008" }
      ]
    },
    {
      title: "Fastest Fifty",
      records: [
        { player: "Pat Cummins", team: "KKR", value: "14 balls", match: "vs MI, 2022" },
        { player: "KL Rahul", team: "KXIP", value: "14 balls", match: "vs DC, 2018" },
        { player: "Sunil Narine", team: "KKR", value: "15 balls", match: "vs RCB, 2017" },
        { player: "Suresh Raina", team: "CSK", value: "16 balls", match: "vs KXIP, 2014" },
        { player: "Yusuf Pathan", team: "KKR", value: "15 balls", match: "vs MI, 2010" }
      ]
    },
    {
      title: "Most Sixes in an Innings",
      records: [
        { player: "Chris Gayle", team: "RCB", value: "17", match: "vs PWI, 2013" },
        { player: "AB de Villiers", team: "RCB", value: "12", match: "vs GL, 2016" },
        { player: "Rishabh Pant", team: "DC", value: "10", match: "vs SRH, 2024" },
        { player: "Shane Watson", team: "RR", value: "10", match: "vs CSK, 2018" },
        { player: "Murali Vijay", team: "CSK", value: "10", match: "vs RR, 2010" }
      ]
    }
  ];

  return (
    <ATRContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL All-Time Records</HeroTitle>
          <HeroSubtitle>Historic Milestones & Legendary Performances</HeroSubtitle>
          <HeroDescription>
            Explore the most remarkable records and achievements in IPL history from 2008 to 2025
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Batting Records</SectionTitle>
        <RecordsGrid>
          {battingRecords.map((category, index) => (
            <RecordCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              <RecordList>
                {category.records.map((record, idx) => (
                  <RecordItem key={idx}>
                    <RecordRank>#{idx + 1}</RecordRank>
                    <RecordInfo>
                      <RecordPlayer>{record.player}</RecordPlayer>
                      <RecordTeam>{record.team}</RecordTeam>
                      <RecordValue>{record.value}</RecordValue>
                      {record.match && <RecordMatch>{record.match}</RecordMatch>}
                      {record.seasons && <RecordSeasons>{record.seasons}</RecordSeasons>}
                    </RecordInfo>
                  </RecordItem>
                ))}
              </RecordList>
            </RecordCategory>
          ))}
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Bowling Records</SectionTitle>
        <RecordsGrid>
          {bowlingRecords.map((category, index) => (
            <RecordCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              <RecordList>
                {category.records.map((record, idx) => (
                  <RecordItem key={idx}>
                    <RecordRank>#{idx + 1}</RecordRank>
                    <RecordInfo>
                      <RecordPlayer>{record.player}</RecordPlayer>
                      <RecordTeam>{record.team}</RecordTeam>
                      <RecordValue>{record.value}</RecordValue>
                      {record.match && <RecordMatch>{record.match}</RecordMatch>}
                      {record.seasons && <RecordSeasons>{record.seasons}</RecordSeasons>}
                    </RecordInfo>
                  </RecordItem>
                ))}
              </RecordList>
            </RecordCategory>
          ))}
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Team Records</SectionTitle>
        <RecordsGrid>
          {teamRecords.map((category, index) => (
            <RecordCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              <RecordList>
                {category.records.map((record, idx) => (
                  <RecordItem key={idx}>
                    <RecordRank>#{idx + 1}</RecordRank>
                    <RecordInfo>
                      <RecordPlayer>{record.team}</RecordPlayer>
                      <RecordValue>{record.value}</RecordValue>
                      {record.opponent && <RecordMatch>vs {record.opponent}</RecordMatch>}
                      {record.season && <RecordSeasons>{record.season}</RecordSeasons>}
                      {record.years && <RecordSeasons>{record.years}</RecordSeasons>}
                    </RecordInfo>
                  </RecordItem>
                ))}
              </RecordList>
            </RecordCategory>
          ))}
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Fielding Records</SectionTitle>
        <RecordsGrid>
          {fieldingRecords.map((category, index) => (
            <RecordCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              <RecordList>
                {category.records.map((record, idx) => (
                  <RecordItem key={idx}>
                    <RecordRank>#{idx + 1}</RecordRank>
                    <RecordInfo>
                      <RecordPlayer>{record.player}</RecordPlayer>
                      <RecordTeam>{record.team}</RecordTeam>
                      <RecordValue>{record.value}</RecordValue>
                    </RecordInfo>
                  </RecordItem>
                ))}
              </RecordList>
            </RecordCategory>
          ))}
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Milestone Records</SectionTitle>
        <RecordsGrid>
          {milestoneRecords.map((category, index) => (
            <RecordCategory key={index}>
              <CategoryTitle>{category.title}</CategoryTitle>
              <RecordList>
                {category.records.map((record, idx) => (
                  <RecordItem key={idx}>
                    <RecordRank>#{idx + 1}</RecordRank>
                    <RecordInfo>
                      <RecordPlayer>{record.player}</RecordPlayer>
                      <RecordTeam>{record.team}</RecordTeam>
                      <RecordValue>{record.value}</RecordValue>
                      {record.match && <RecordMatch>{record.match}</RecordMatch>}
                    </RecordInfo>
                  </RecordItem>
                ))}
              </RecordList>
            </RecordCategory>
          ))}
        </RecordsGrid>
      </Section>

      <Section>
        <SectionTitle>Legendary Moments</SectionTitle>
        <MomentsContainer>
          <MomentCard>
            <MomentYear>2008</MomentYear>
            <MomentTitle>First IPL Final</MomentTitle>
            <MomentDescription>
              Rajasthan Royals defeated Chennai Super Kings in the inaugural IPL final, 
              marking the beginning of India's premier T20 league.
            </MomentDescription>
          </MomentCard>
          <MomentCard>
            <MomentYear>2013</MomentYear>
            <MomentTitle>Chris Gayle's 175*</MomentTitle>
            <MomentDescription>
              The highest individual score in IPL history, featuring 17 sixes, 
              redefined batting prowess in T20 cricket.
            </MomentDescription>
          </MomentCard>
          <MomentCard>
            <MomentYear>2016</MomentYear>
            <MomentTitle>Virat Kohli's 973 Runs</MomentTitle>
            <MomentDescription>
              A record season for the ages with 4 centuries and 7 fifties, 
              establishing Kohli as the premier IPL batsman.
            </MomentDescription>
          </MomentCard>
          <MomentCard>
            <MomentYear>2021</MomentYear>
            <MomentTitle>MS Dhoni's Last Ball Six</MomentTitle>
            <MomentDescription>
              The iconic moment that sent CSK to the playoffs, 
              showcasing Dhoni's unmatched finishing abilities.
            </MomentDescription>
          </MomentCard>
        </MomentsContainer>
      </Section>
    </ATRContainer>
  );
};

const ATRContainer = styled.div`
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

const RecordsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const RecordCategory = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const CategoryTitle = styled.h3`
  background-color: #004c93;
  color: white;
  margin: 0;
  padding: 15px 20px;
  font-size: 1.3rem;
`;

const RecordList = styled.div`
  padding: 20px;
`;

const RecordItem = styled.div`
  display: flex;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
`;

const RecordRank = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #ffcc00;
  margin-right: 15px;
  min-width: 30px;
`;

const RecordInfo = styled.div`
  flex: 1;
`;

const RecordPlayer = styled.div`
  font-weight: bold;
  color: #333;
  font-size: 1.1rem;
`;

const RecordTeam = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const RecordValue = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #004c93;
`;

const RecordMatch = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-top: 5px;
`;

const RecordSeasons = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-top: 5px;
`;

const MomentsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
`;

const MomentCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;  
  &:hover {
    transform: translateY(-5px);
  }
`; 
const MomentYear = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #ffcc00;
  margin-bottom: 10px;
`;
const MomentTitle = styled.h4`
  font-size: 1.5rem;
  color: #004c93;
  margin-bottom: 15px;
`;
const MomentDescription = styled.p`
  color: #666;
  font-size: 1rem;
  line-height: 1.5;
`;
export default ATR;
