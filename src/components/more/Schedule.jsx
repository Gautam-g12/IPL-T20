import React, { useState } from 'react';
import styled from 'styled-components';

const Schedule = () => {
  // IPL 2025 Schedule data
  const matches = [
    {
      id: 1,
      date: "22 March, 2025",
      day: "Saturday",
      time: "19:30",
      matchNumber: "Match 1",
      team1: "Mumbai Indians",
      team2: "Chennai Super Kings",
      venue: "Wankhede Stadium, Mumbai",
      city: "Mumbai"
    },
    {
      id: 2,
      date: "23 March, 2025",
      day: "Sunday",
      time: "15:30",
      matchNumber: "Match 2",
      team1: "Royal Challengers Bangalore",
      team2: "Kolkata Knight Riders",
      venue: "M. Chinnaswamy Stadium, Bangalore",
      city: "Bangalore"
    },
    {
      id: 3,
      date: "24 March, 2025",
      day: "Monday",
      time: "19:30",
      matchNumber: "Match 3",
      team1: "Delhi Capitals",
      team2: "Punjab Kings",
      venue: "Arun Jaitley Stadium, Delhi",
      city: "Delhi"
    },
    {
      id: 4,
      date: "25 March, 2025",
      day: "Tuesday",
      time: "19:30",
      matchNumber: "Match 4",
      team1: "Sunrisers Hyderabad",
      team2: "Rajasthan Royals",
      venue: "Rajiv Gandhi International Stadium, Hyderabad",
      city: "Hyderabad"
    },
    {
      id: 5,
      date: "26 March, 2025",
      day: "Wednesday",
      time: "19:30",
      matchNumber: "Match 5",
      team1: "Gujarat Titans",
      team2: "Lucknow Super Giants",
      venue: "Narendra Modi Stadium, Ahmedabad",
      city: "Ahmedabad"
    },
    {
      id: 6,
      date: "28 March, 2025",
      day: "Friday",
      time: "19:30",
      matchNumber: "Match 6",
      team1: "Chennai Super Kings",
      team2: "Royal Challengers Bangalore",
      venue: "MA Chidambaram Stadium, Chennai",
      city: "Chennai"
    },
    {
      id: 7,
      date: "29 March, 2025",
      day: "Saturday",
      time: "15:30",
      matchNumber: "Match 7",
      team1: "Kolkata Knight Riders",
      team2: "Delhi Capitals",
      venue: "Eden Gardens, Kolkata",
      city: "Kolkata"
    },
    {
      id: 8,
      date: "29 March, 2025",
      day: "Saturday",
      time: "19:30",
      matchNumber: "Match 8",
      team1: "Punjab Kings",
      team2: "Sunrisers Hyderabad",
      venue: "PCA Stadium, Mohali",
      city: "Mohali"
    },
    {
      id: 9,
      date: "30 March, 2025",
      day: "Sunday",
      time: "15:30",
      matchNumber: "Match 9",
      team1: "Rajasthan Royals",
      team2: "Lucknow Super Giants",
      venue: "Sawai Mansingh Stadium, Jaipur",
      city: "Jaipur"
    },
    {
      id: 10,
      date: "30 March, 2025",
      day: "Sunday",
      time: "19:30",
      matchNumber: "Match 10",
      team1: "Mumbai Indians",
      team2: "Gujarat Titans",
      venue: "Wankhede Stadium, Mumbai",
      city: "Mumbai"
    }
  ];

  // Key dates
  const keyDates = [
    {
      title: "IPL 2025 Opening Ceremony",
      date: "21 March, 2025",
      time: "18:00",
      venue: "Narendra Modi Stadium, Ahmedabad"
    },
    {
      title: "League Stage Ends",
      date: "19 May, 2025",
      time: "-",
      venue: "-"
    },
    {
      title: "Qualifier 1",
      date: "21 May, 2025",
      time: "19:30",
      venue: "Narendra Modi Stadium, Ahmedabad"
    },
    {
      title: "Eliminator",
      date: "22 May, 2025",
      time: "19:30",
      venue: "Narendra Modi Stadium, Ahmedabad"
    },
    {
      title: "Qualifier 2",
      date: "24 May, 2025",
      time: "19:30",
      venue: "Narendra Modi Stadium, Ahmedabad"
    },
    {
      title: "IPL 2025 Final",
      date: "25 May, 2025",
      time: "19:30",
      venue: "Narendra Modi Stadium, Ahmedabad"
    }
  ];

  // Venues
  const venues = [
    {
      name: "Wankhede Stadium",
      city: "Mumbai",
      matches: 7
    },
    {
      name: "M. Chinnaswamy Stadium",
      city: "Bangalore",
      matches: 7
    },
    {
      name: "Arun Jaitley Stadium",
      city: "Delhi",
      matches: 7
    },
    {
      name: "Eden Gardens",
      city: "Kolkata",
      matches: 7
    },
    {
      name: "Rajiv Gandhi International Stadium",
      city: "Hyderabad",
      matches: 7
    },
    {
      name: "MA Chidambaram Stadium",
      city: "Chennai",
      matches: 7
    },
    {
      name: "Sawai Mansingh Stadium",
      city: "Jaipur",
      matches: 7
    },
    {
      name: "PCA Stadium",
      city: "Mohali",
      matches: 7
    },
    {
      name: "Ekana Cricket Stadium",
      city: "Lucknow",
      matches: 7
    },
    {
      name: "Narendra Modi Stadium",
      city: "Ahmedabad",
      matches: 8
    }
  ];

  // Teams for filter
  const teams = [
    "All Teams",
    "Mumbai Indians",
    "Chennai Super Kings",
    "Royal Challengers Bangalore",
    "Kolkata Knight Riders",
    "Delhi Capitals",
    "Punjab Kings",
    "Sunrisers Hyderabad",
    "Rajasthan Royals",
    "Gujarat Titans",
    "Lucknow Super Giants"
  ];

  // State for filters
  const [selectedTeam, setSelectedTeam] = useState("All Teams");
  const [selectedVenue, setSelectedVenue] = useState("All Venues");
  const [selectedMonth, setSelectedMonth] = useState("All Months");

  // Filter matches based on selected filters
  const filteredMatches = matches.filter(match => {
    const teamMatch = selectedTeam === "All Teams" || 
                     match.team1 === selectedTeam || 
                     match.team2 === selectedTeam;
    const venueMatch = selectedVenue === "All Venues" || 
                      match.city === selectedVenue;
    const monthMatch = selectedMonth === "All Months" || 
                      match.date.includes(selectedMonth);
    
    return teamMatch && venueMatch && monthMatch;
  });

  return (
    <ScheduleContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Schedule</HeroTitle>
          <HeroSubtitle>Complete Match Fixtures & Key Dates</HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Match Schedule</SectionTitle>
        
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
            <FilterLabel>Filter by Venue:</FilterLabel>
            <FilterSelect 
              value={selectedVenue} 
              onChange={(e) => setSelectedVenue(e.target.value)}
            >
              <option value="All Venues">All Venues</option>
              {venues.map(venue => (
                <option key={venue.city} value={venue.city}>{venue.city}</option>
              ))}
            </FilterSelect>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Filter by Month:</FilterLabel>
            <FilterSelect 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="All Months">All Months</option>
              <option value="March">March</option>
              <option value="April">April</option>
              <option value="May">May</option>
            </FilterSelect>
          </FilterGroup>
        </Filters>

        <MatchesTable>
          <thead>
            <tr>
              <th>Date</th>
              <th>Match</th>
              <th>Time</th>
              <th>Venue</th>
            </tr>
          </thead>
          <tbody>
            {filteredMatches.map(match => (
              <tr key={match.id}>
                <td>
                  <DateInfo>
                    <div className="date">{match.date}</div>
                    <div className="day">{match.day}</div>
                  </DateInfo>
                </td>
                <td className="match-info">
                  <div className="match-number">{match.matchNumber}</div>
                  <div className="teams">
                    <span className="team">{match.team1}</span>
                    <span className="vs">vs</span>
                    <span className="team">{match.team2}</span>
                  </div>
                </td>
                <td className="time">{match.time} IST</td>
                <td className="venue">{match.venue}</td>
              </tr>
            ))}
          </tbody>
        </MatchesTable>
      </Section>

      <Section>
        <SectionTitle>Key Dates</SectionTitle>
        <KeyDatesContainer>
          {keyDates.map((date, index) => (
            <KeyDateCard key={index}>
              <KeyDateTitle>{date.title}</KeyDateTitle>
              <KeyDateDetails>
                <div className="date">{date.date}</div>
                {date.time !== "-" && <div className="time">{date.time} IST</div>}
                {date.venue !== "-" && <div className="venue">{date.venue}</div>}
              </KeyDateDetails>
            </KeyDateCard>
          ))}
        </KeyDatesContainer>
      </Section>

      <Section>
        <SectionTitle>Venues</SectionTitle>
        <VenuesGrid>
          {venues.map((venue, index) => (
            <VenueCard key={index}>
              <VenueName>{venue.name}</VenueName>
              <VenueCity>{venue.city}</VenueCity>
              <VenueMatches>{venue.matches} matches</VenueMatches>
            </VenueCard>
          ))}
        </VenuesGrid>
      </Section>

      <Section>
        <SectionTitle>Important Information</SectionTitle>
        <InfoContainer>
          <InfoCard>
            <InfoIcon>📅</InfoIcon>
            <InfoTitle>Match Timings</InfoTitle>
            <InfoDescription>
              Afternoon matches start at 15:30 IST and evening matches at 19:30 IST. 
              All timings are subject to change as per BCCI guidelines.
            </InfoDescription>
          </InfoCard>
          <InfoCard>
            <InfoIcon>🏟️</InfoIcon>
            <InfoTitle>Stadium Capacity</InfoTitle>
            <InfoDescription>
              Stadiums will operate at 100% capacity for IPL 2025. 
              Fans are encouraged to book tickets in advance.
            </InfoDescription>
          </InfoCard>
          <InfoCard>
            <InfoIcon>📺</InfoIcon>
            <InfoTitle>Broadcast</InfoTitle>
            <InfoDescription>
              All matches will be broadcast live on Star Sports Network and 
              streamed on JioCinema app in multiple languages.
            </InfoDescription>
          </InfoCard>
        </InfoContainer>
      </Section>
    </ScheduleContainer>
  );
};

const ScheduleContainer = styled.div`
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
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
  justify-content: center;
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

const MatchesTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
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

const KeyDatesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const KeyDateCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const KeyDateTitle = styled.h3`
  margin: 0 0 15px;
  color: #004c93;
  font-size: 1.3rem;
`;

const KeyDateDetails = styled.div`
  .date {
    font-weight: 600;
    color: #333;
    margin-bottom: 5px;
  }
  
  .time, .venue {
    color: #666;
    margin-bottom: 5px;
  }
`;

const VenuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const VenueCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const VenueName = styled.h3`
  margin: 0 0 5px;
  color: #333;
  font-size: 1.2rem;
`;

const VenueCity = styled.div`
  color: #666;
  margin-bottom: 10px;
`;

const VenueMatches = styled.div`
  background-color: #f8f9fa;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #555;
  display: inline-block;
`;

const InfoContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const InfoCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const InfoIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 15px;
`;

const InfoTitle = styled.h3`
  margin: 0 0 10px;
  color: #333;
  font-size: 1.2rem;
`;

const InfoDescription = styled.p`
  color: #666;
  line-height: 1.5;
`;

export default Schedule;