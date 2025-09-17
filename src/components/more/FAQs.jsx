import React, { useState } from 'react';
import styled from 'styled-components';

const FAQs = () => {
  // FAQ categories and questions
  const faqData = [
    {
      category: "Tournament",
      questions: [
        {
          id: 1,
          question: "What is the format of IPL 2025?",
          answer: "IPL 2025 follows a double round-robin format where each team plays every other team twice - once at home and once away. The top 4 teams in the league stage qualify for the playoffs, which include Qualifier 1, Eliminator, Qualifier 2, and the Final."
        },
        {
          id: 2,
          question: "How many teams are participating in IPL 2025?",
          answer: "10 teams are participating in IPL 2025: Chennai Super Kings, Delhi Capitals, Gujarat Titans, Kolkata Knight Riders, Lucknow Super Giants, Mumbai Indians, Punjab Kings, Rajasthan Royals, Royal Challengers Bangalore, and Sunrisers Hyderabad."
        },
        {
          id: 3,
          question: "When does IPL 2025 start and end?",
          answer: "IPL 2025 is scheduled to start on March 22, 2025, and will conclude with the final on May 28, 2025."
        },
        {
          id: 4,
          question: "How are the playoffs structured?",
          answer: "The playoffs consist of four matches: Qualifier 1 (1st vs 2nd), Eliminator (3rd vs 4th), Qualifier 2 (Winner of Eliminator vs Loser of Qualifier 1), and the Final (Winner of Qualifier 1 vs Winner of Qualifier 2)."
        }
      ]
    },
    {
      category: "Tickets",
      questions: [
        {
          id: 5,
          question: "How can I buy IPL 2025 tickets?",
          answer: "Tickets for IPL 2025 can be purchased through the official IPL website, official team websites, and authorized ticketing partners like BookMyShow and Paytm Insider. Tickets are also available at stadium box offices on match days, subject to availability."
        },
        {
          id: 6,
          question: "What are the ticket prices for IPL matches?",
          answer: "Ticket prices vary based on the venue, match importance, and seating category. Prices typically range from ₹800 for general admission to ₹20,000 for premium hospitality packages. Playoff matches and finals have higher pricing."
        },
        {
          id: 7,
          question: "Can children attend IPL matches?",
          answer: "Yes, children are welcome at IPL matches. Children below 5 years of age get free entry without a separate seat. Children between 5-12 years may be eligible for discounted tickets at select venues."
        },
        {
          id: 8,
          question: "What items are prohibited inside IPL stadiums?",
          answer: "Prohibited items include outside food and beverages, cameras with professional lenses, weapons, sharp objects, banners with commercial or political messages, and any items that could be used as projectiles. A complete list is available on the official IPL website."
        }
      ]
    },
    {
      category: "Broadcasting",
      questions: [
        {
          id: 9,
          question: "Where can I watch IPL 2025 matches?",
          answer: "IPL 2025 matches will be broadcast live on the Star Sports Network in multiple languages. Digital streaming will be available on the JioCinema app and website with features like multiple camera angles, interactive stats, and commentary in multiple languages."
        },
        {
          id: 10,
          question: "Is IPL 2025 available internationally?",
          answer: "Yes, IPL 2025 will be broadcast in over 120 countries through various international broadcasters. In the UK, it's available on Sky Sports, in the USA on Willow TV, in Australia on Fox Sports, and in the Middle East on beIN Sports."
        },
        {
          id: 11,
          question: "Can I watch IPL matches for free?",
          answer: "Yes, JioCinema will offer free streaming of all IPL 2025 matches in India. International viewers may need subscriptions to their respective broadcasters."
        },
        {
          id: 12,
          question: "What languages are available for commentary?",
          answer: "Commentary is available in multiple languages including English, Hindi, Tamil, Telugu, Kannada, Bengali, and Marathi on both television and digital platforms."
        }
      ]
    },
    {
      category: "Teams & Players",
      questions: [
        {
          id: 13,
          question: "How are IPL teams formed?",
          answer: "IPL teams are formed through an auction where franchises bid for players. Each team has a salary cap and must maintain a squad of 25 players with a mix of Indian and international players, including a minimum of 8 uncapped Indian players."
        },
        {
          id: 14,
          question: "What is the salary cap for IPL teams?",
          answer: "For IPL 2025, each team has a salary cap of ₹100 crore. Teams must spend at least 75% of their cap and can retain players before the auction within specific retention rules."
        },
        {
          id: 15,
          question: "How many overseas players can play in a team?",
          answer: "Each IPL team can have a maximum of 4 overseas players in their playing XI. Teams can sign up to 8 overseas players for their squad."
        },
        {
          id: 16,
          question: "What is the Impact Player rule?",
          answer: "The Impact Player rule allows teams to substitute one player during the match. The substitute can bat and bowl but cannot bowl if they replace a bowler who has already bowled. This rule adds tactical flexibility to the game."
        }
      ]
    },
    {
      category: "Rules & Regulations",
      questions: [
        {
          id: 17,
          question: "What happens if a match is tied?",
          answer: "If a match is tied, a Super Over is played to determine the winner. If the Super Over is also tied, subsequent Super Overs are played until there's a winner."
        },
        {
          id: 18,
          question: "How is the Net Run Rate (NRR) calculated?",
          answer: "Net Run Rate is calculated as (Total Runs Scored / Total Overs Faced) - (Total Runs Conceded / Total Overs Bowled). It's used to break ties in team standings."
        },
        {
          id: 19,
          question: "What are DRS and Umpire Call?",
          answer: "DRS (Decision Review System) allows teams to challenge on-field umpire decisions. Each team gets one review per innings. 'Umpire's Call' means the on-field decision stands if the technology shows inconclusive evidence."
        },
        {
          id: 20,
          question: "What are the fielding restrictions in IPL?",
          answer: "During the Powerplay (overs 1-6), only 2 fielders are allowed outside the 30-yard circle. From overs 7-15, a maximum of 4 fielders can be outside. In the final 5 overs, a maximum of 5 fielders can be outside the circle."
        }
      ]
    },
    {
      category: "Fantasy & Engagement",
      questions: [
        {
          id: 21,
          question: "How can I play IPL Fantasy Cricket?",
          answer: "You can play IPL Fantasy Cricket on the official IPL Fantasy League website or app. Create your virtual team, earn points based on real player performances, and compete with other fans for exciting prizes."
        },
        {
          id: 22,
          question: "Are there any official IPL mobile apps?",
          answer: "Yes, the official IPL app is available on both iOS and Android. It provides live scores, news, videos, fantasy games, and exclusive content. Additionally, the JioCinema app offers live streaming and interactive features."
        },
        {
          id: 23,
          question: "How can I get updates about IPL matches?",
          answer: "You can get live updates through the official IPL website, mobile app, social media channels, and sports news platforms. Push notifications are available on the official app for real-time updates."
        },
        {
          id: 24,
          question: "Does IPL have official merchandise?",
          answer: "Yes, official IPL merchandise is available on the official IPL website, team websites, and at stadiums during matches. Merchandise includes jerseys, caps, accessories, and collectibles for all teams."
        }
      ]
    }
  ];

  // State for expanded questions
  const [expandedId, setExpandedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Tournament");
  const [searchTerm, setSearchTerm] = useState("");

  // Toggle FAQ item
  const toggleFAQ = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Filter FAQs based on search term
  const filteredFAQs = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <FAQsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Frequently Asked Questions</HeroTitle>
          <HeroSubtitle>Everything you need to know about IPL 2025</HeroSubtitle>
          <HeroDescription>
            Find answers to common questions about the tournament, tickets, teams, and more
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SearchContainer>
          <SearchInput
            type="text"
            placeholder="Search for a question..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </SearchContainer>

        <CategoryTabs>
          {faqData.map((category) => (
            <CategoryTab
              key={category.category}
              active={activeCategory === category.category}
              onClick={() => setActiveCategory(category.category)}
            >
              {category.category}
            </CategoryTab>
          ))}
        </CategoryTabs>

        <FAQsList>
          {filteredFAQs.map((category) => (
            category.category === activeCategory && (
              <CategorySection key={category.category}>
                <CategoryTitle>{category.category}</CategoryTitle>
                {category.questions.map((faq) => (
                  <FAQItem key={faq.id}>
                    <Question onClick={() => toggleFAQ(faq.id)}>
                      <QuestionText>{faq.question}</QuestionText>
                      <ExpandIcon>{expandedId === faq.id ? '−' : '+'}</ExpandIcon>
                    </Question>
                    <Answer expanded={expandedId === faq.id}>
                      {faq.answer}
                    </Answer>
                  </FAQItem>
                ))}
              </CategorySection>
            )
          ))}
        </FAQsList>

        {searchTerm && filteredFAQs.every(category => category.questions.length === 0) && (
          <NoResults>
            <NoResultsIcon>🔍</NoResultsIcon>
            <NoResultsText>No questions found matching "{searchTerm}"</NoResultsText>
            <NoResultsSubtext>Try searching with different keywords</NoResultsSubtext>
          </NoResults>
        )}
      </Section>

      <Section>
        <ContactSection>
          <ContactTitle>Still have questions?</ContactTitle>
          <ContactDescription>
            Can't find what you're looking for? Reach out to us and we'll be happy to help.
          </ContactDescription>
          <ContactButtons>
            <ContactButton href="mailto:support@ipl.in">Email Support</ContactButton>
            <ContactButton href="https://www.iplt20.com/contact" target="_blank">Contact Form</ContactButton>
          </ContactButtons>
        </ContactSection>
      </Section>
    </FAQsContainer>
  );
};

const FAQsContainer = styled.div`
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

const SearchContainer = styled.div`
  max-width: 600px;
  margin: 0 auto 60px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 15px 20px;
  border-radius: 50px;
  border: 1px solid #ddd;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const CategoryTabs = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 40px;
`;

const CategoryTab = styled.button`
  padding: 10px 20px;
  border-radius: 25px;
  border: none;
  background-color: ${props => props.active ? '#004c93' : '#e9ecef'};
  color: ${props => props.active ? 'white' : '#333'};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.active ? '#003670' : '#dee2e6'};
  }
`;

const FAQsList = styled.div``;

const CategorySection = styled.div`
  margin-bottom: 60px;
`;

const CategoryTitle = styled.h2`
  font-size: 2rem;
  color: #004c93;
  margin-bottom: 30px;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 80px;
    height: 3px;
    background-color: #ffcc00;
  }
`;

const FAQItem = styled.div`
  background-color: white;
  border-radius: 10px;
  margin-bottom: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const Question = styled.div`
  padding: 20px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8f9fa;
`;

const QuestionText = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  padding-right: 20px;
`;

const ExpandIcon = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #004c93;
  min-width: 30px;
  text-align: center;
`;

const Answer = styled.div`
  padding: ${props => props.expanded ? '20px' : '0 20px'};
  max-height: ${props => props.expanded ? '1000px' : '0'};
  overflow: hidden;
  color: #555;
  line-height: 1.6;
  transition: all 0.3s ease;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 60px 20px;
`;

const NoResultsIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 20px;
`;

const NoResultsText = styled.div`
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 10px;
`;

const NoResultsSubtext = styled.div`
  color: #666;
`;

const ContactSection = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const ContactTitle = styled.h2`
  font-size: 2rem;
  color: #004c93;
  margin-bottom: 15px;
`;

const ContactDescription = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ContactButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const ContactButton = styled.a`
  background-color: #004c93;
  color: white;
  padding: 12px 25px;
  border-radius: 25px;
  text-decoration: none;
  font-size: 1rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

export default FAQs;