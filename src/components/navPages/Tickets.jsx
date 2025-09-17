import React from 'react';
import styled from 'styled-components';

const Tickets = () => {
  // Match schedule data
  const matches = [
    {
      id: 1,
      date: "March 22, 2025",
      day: "Saturday",
      time: "7:30 PM",
      match: "Mumbai Indians vs Chennai Super Kings",
      venue: "Wankhede Stadium, Mumbai",
      ticketRange: "₹1,500 - ₹15,000"
    },
    {
      id: 2,
      date: "March 23, 2025",
      day: "Sunday",
      time: "3:30 PM",
      match: "Royal Challengers Bangalore vs Kolkata Knight Riders",
      venue: "M. Chinnaswamy Stadium, Bangalore",
      ticketRange: "₹1,200 - ₹12,000"
    },
    {
      id: 3,
      date: "March 24, 2025",
      day: "Monday",
      time: "7:30 PM",
      match: "Delhi Capitals vs Rajasthan Royals",
      venue: "Arun Jaitley Stadium, Delhi",
      ticketRange: "₹1,000 - ₹10,000"
    },
    {
      id: 4,
      date: "March 25, 2025",
      day: "Tuesday",
      time: "7:30 PM",
      match: "Sunrisers Hyderabad vs Gujarat Titans",
      venue: "Rajiv Gandhi International Stadium, Hyderabad",
      ticketRange: "₹1,000 - ₹12,000"
    },
    {
      id: 5,
      date: "March 28, 2025",
      day: "Friday",
      time: "7:30 PM",
      match: "Lucknow Super Giants vs Punjab Kings",
      venue: "BRSABV Ekana Cricket Stadium, Lucknow",
      ticketRange: "₹800 - ₹8,000"
    },
    {
      id: 6,
      date: "April 5, 2025",
      day: "Saturday",
      time: "7:30 PM",
      match: "Chennai Super Kings vs Kolkata Knight Riders",
      venue: "MA Chidambaram Stadium, Chennai",
      ticketRange: "₹1,500 - ₹15,000"
    },
    {
      id: 7,
      date: "April 12, 2025",
      day: "Saturday",
      time: "7:30 PM",
      match: "Mumbai Indians vs Royal Challengers Bangalore",
      venue: "Wankhede Stadium, Mumbai",
      ticketRange: "₹2,000 - ₹20,000"
    },
    {
      id: 8,
      date: "April 19, 2025",
      day: "Saturday",
      time: "7:30 PM",
      match: "Gujarat Titans vs Rajasthan Royals",
      venue: "Narendra Modi Stadium, Ahmedabad",
      ticketRange: "₹1,500 - ₹18,000"
    }
  ];

  // Stadiums data
  const stadiums = [
    {
      id: 1,
      name: "Wankhede Stadium",
      city: "Mumbai",
      capacity: "33,108",
      image: "/public/Stadium/Wankhede Stadium.jpg",
      description: "Home of Mumbai Indians, known for its electric atmosphere and sea-facing location."
    },
    {
      id: 2,
      name: "M. Chinnaswamy Stadium",
      city: "Bangalore",
      capacity: "40,000",
      image: "/public/Stadium/Chinnaswamy_Stadium.webp",
      description: "Home of Royal Challengers Bangalore, famous for its enthusiastic crowd."
    },
    {
      id: 3,
      name: "Arun Jaitley Stadium",
      city: "Delhi",
      capacity: "41,820",
      image: "/public/Stadium/Arun-Jaitley-Stadium-1.jpg",
      description: "Home of Delhi Capitals, known for its historic significance and modern facilities."
    },
    {
      id: 4,
      name: "Rajiv Gandhi International Stadium",
      city: "Hyderabad",
      capacity: "55,000",
      image: "/public/Stadium/Rajiv-Gandhi-International-Cricket-Stadium-1024x515.jpg",
      description: "Home of Sunrisers Hyderabad, one of the largest cricket stadiums in India."
    },
    {
      id: 5,
      name: "BRSABV Ekana Cricket Stadium",
      city: "Lucknow",
      capacity: "50,000",
      image: "/public/Stadium/Ekana_cricket_stadium.webp",
      description: "Home of Lucknow Super Giants, a state-of-the-art facility with world-class amenities."
    },
    {
      id: 6,
      name: "MA Chidambaram Stadium",
      city: "Chennai",
      capacity: "50,000",
      image: "/public/Stadium/MA-Chidambaram-Stadium-.webp",
      description: "Home of Chennai Super Kings, known for its passionate fans and spinning tracks."
    },
    {
      id: 7,
      name: "Narendra Modi Stadium",
      city: "Ahmedabad",
      capacity: "132,000",
      image: "/public/Stadium/Narendra-Modi-Stadium-1.jpg",
      description: "World's largest cricket stadium, home of Gujarat Titans, known for its magnificent structure."
    },
    {
        id: 8,
        name: "Eden Gardens",
        city: "Kolkata",
        capacity: "66,000",
        image: "/public/Stadium/Eden-Garden.webp",
        description: "Home of Kolkata Knight Riders, one of the most iconic cricket stadiums in the world."
    },
    {
        id: 9,
        name: "Sawai Mansingh Stadium",
        city: "Jaipur",
        capacity: "30,000",
        image: "/public/Stadium/Sawai-Mansingh-Stadium-Jaipur.webp",
        description: "Home of Rajasthan Royals, known for its unique architecture and vibrant atmosphere."
    }
  ];

  // Ticket categories
  const ticketCategories = [
    {
      name: "Platinum",
      description: "Best seats in the house with premium hospitality",
      features: ["Premium seating", "Complimentary food & beverages", "VIP parking", "Exclusive merchandise"],
      priceRange: "₹10,000 - ₹20,000"
    },
    {
      name: "Gold",
      description: "Excellent views with great amenities",
      features: ["Comfortable seating", "Food & beverage coupons", "Dedicated entry", "Team merchandise"],
      priceRange: "₹5,000 - ₹10,000"
    },
    {
      name: "Silver",
      description: "Good value seats with decent views",
      features: ["Standard seating", "Food & beverage access", "General entry", "Match program"],
      priceRange: "₹2,000 - ₹5,000"
    },
    {
      name: "General",
      description: "Affordable seats for passionate fans",
      features: ["Basic seating", "Food stalls available", "General entry", "Team flags"],
      priceRange: "₹800 - ₹2,000"
    }
  ];

  return (
    <TicketsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Tickets</HeroTitle>
          <HeroSubtitle>Book Your Seats for the Ultimate Cricket Experience</HeroSubtitle>
          <HeroDescription>
            Get ready for the most exciting cricket tournament! Secure your tickets now to witness 
            thrilling matches, superstars in action, and unforgettable moments.
          </HeroDescription>
          <CTAButton>Book Tickets Now</CTAButton>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>How to Buy Tickets</SectionTitle>
        <PurchaseSteps>
          <Step>
            <StepNumber>1</StepNumber>
            <StepTitle>Select Match</StepTitle>
            <StepDescription>Choose from the exciting lineup of IPL 2025 matches</StepDescription>
          </Step>
          <Step>
            <StepNumber>2</StepNumber>
            <StepTitle>Choose Seats</StepTitle>
            <StepDescription>Select your preferred seating category and location</StepDescription>
          </Step>
          <Step>
            <StepNumber>3</StepNumber>
            <StepTitle>Make Payment</StepTitle>
            <StepDescription>Complete your purchase through our secure payment gateway</StepDescription>
          </Step>
          <Step>
            <StepNumber>4</StepNumber>
            <StepTitle>Get Tickets</StepTitle>
            <StepDescription>Receive your e-tickets via email and SMS</StepDescription>
          </Step>
        </PurchaseSteps>
      </Section>

      <Section>
        <SectionTitle>Match Schedule</SectionTitle>
        <MatchesTable>
          <thead>
            <tr>
              <th>Date</th>
              <th>Match</th>
              <th>Venue</th>
              <th>Ticket Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {matches.map(match => (
              <tr key={match.id}>
                <td>
                  <DateInfo>
                    <div className="date">{match.date}</div>
                    <div className="day">{match.day}</div>
                    <div className="time">{match.time}</div>
                  </DateInfo>
                </td>
                <td className="match">{match.match}</td>
                <td className="venue">{match.venue}</td>
                <td className="price">{match.ticketRange}</td>
                <td>
                  <BookButton>Book Now</BookButton>
                </td>
              </tr>
            ))}
          </tbody>
        </MatchesTable>
      </Section>

      <Section>
        <SectionTitle>Ticket Categories</SectionTitle>
        <CategoriesGrid>
          {ticketCategories.map((category, index) => (
            <CategoryCard key={index}>
              <CategoryName>{category.name}</CategoryName>
              <CategoryPrice>{category.priceRange}</CategoryPrice>
              <CategoryDescription>{category.description}</CategoryDescription>
              <CategoryFeatures>
                {category.features.map((feature, idx) => (
                  <Feature key={idx}>
                    <FeatureIcon>✓</FeatureIcon>
                    {feature}
                  </Feature>
                ))}
              </CategoryFeatures>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </Section>

      <Section>
        <SectionTitle>Stadiums</SectionTitle>
        <StadiumsGrid>
          {stadiums.map(stadium => (
            <StadiumCard key={stadium.id}>
              <StadiumImage>
                <img src={stadium.image} alt={stadium.name} />
              </StadiumImage>
              <StadiumInfo>
                <StadiumName>{stadium.name}</StadiumName>
                <StadiumLocation>{stadium.city}</StadiumLocation>
                <StadiumCapacity>Capacity: {stadium.capacity}</StadiumCapacity>
                <StadiumDescription>{stadium.description}</StadiumDescription>
              </StadiumInfo>
            </StadiumCard>
          ))}
        </StadiumsGrid>
      </Section>

      <Section>
        <SectionTitle>Important Information</SectionTitle>
        <InfoGrid>
          <InfoCard>
            <InfoIcon>📅</InfoIcon>
            <InfoTitle>Booking Period</InfoTitle>
            <InfoDescription>Tickets will be available for purchase from February 15, 2025 onwards</InfoDescription>
          </InfoCard>
          <InfoCard>
            <InfoIcon>👶</InfoIcon>
            <InfoTitle>Children Policy</InfoTitle>
            <InfoDescription>Children below 5 years get free entry. No separate seat will be provided.</InfoDescription>
          </InfoCard>
          <InfoCard>
            <InfoIcon>🎫</InfoIcon>
            <InfoTitle>Ticket Transfer</InfoTitle>
            <InfoDescription>Tickets can be transferred once through the official app 24 hours before the match</InfoDescription>
          </InfoCard>
          <InfoCard>
            <InfoIcon>🔒</InfoIcon>
            <InfoTitle>Security</InfoTitle>
            <InfoDescription>All bags will be checked. Prohibited items include outside food, cameras, and weapons</InfoDescription>
          </InfoCard>
        </InfoGrid>
      </Section>

      <Section>
        <SectionTitle>Terms & Conditions</SectionTitle>
        <TermsList>
          <li>Tickets are non-refundable except in case of match cancellation</li>
          <li>Resale of tickets above face value is strictly prohibited</li>
          <li>Management reserves the right to refuse entry or evict any spectator</li>
          <li>Alcohol will not be served to spectators below 25 years of age</li>
          <li>Smoking is prohibited inside the stadium premises</li>
          <li>Event date and time are subject to change as per BCCI guidelines</li>
        </TermsList>
      </Section>
    </TicketsContainer>
  );
};

const TicketsContainer = styled.div`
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
  margin-bottom: 30px;
  opacity: 0.8;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButton = styled.button`
  background-color: #ffcc00;
  color: #004c93;
  border: none;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #ffd633;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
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

const PurchaseSteps = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 30px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Step = styled.div`
  flex: 1;
  min-width: 200px;
  text-align: center;
  padding: 30px 20px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StepNumber = styled.div`
  width: 50px;
  height: 50px;
  background-color: #004c93;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto 20px;
`;

const StepTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #333;
`;

const StepDescription = styled.p`
  color: #666;
  line-height: 1.5;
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
  
  .time {
    color: #004c93;
    font-weight: 500;
  }
`;

const BookButton = styled.button`
  background-color: #004c93;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;

const CategoryCard = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const CategoryName = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #004c93;
`;

const CategoryPrice = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #ffcc00;
  margin-bottom: 15px;
`;

const CategoryDescription = styled.p`
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
`;

const CategoryFeatures = styled.ul`
  padding-left: 0;
  list-style: none;
`;

const Feature = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  color: #555;
`;

const FeatureIcon = styled.span`
  color: #28a745;
  font-weight: bold;
  margin-right: 10px;
`;

const StadiumsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const StadiumCard = styled.div`
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const StadiumImage = styled.div`
  height: 200px;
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
  margin: 0 0 5px;
  color: #333;
  font-size: 1.4rem;
`;

const StadiumLocation = styled.div`
  color: #666;
  margin-bottom: 10px;
`;

const StadiumCapacity = styled.div`
  background-color: #f8f9fa;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.9rem;
  color: #555;
  display: inline-block;
  margin-bottom: 15px;
`;

const StadiumDescription = styled.p`
  color: #666;
  line-height: 1.5;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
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

const TermsList = styled.ul`
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  li {
    margin-bottom: 15px;
    line-height: 1.6;
    color: #555;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

export default Tickets;