import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Fantasy = () => {
  // State for age verification popup
  const [showAgePopup, setShowAgePopup] = useState(true);
  const [userAge, setUserAge] = useState(null);
  const [ageInput, setAgeInput] = useState('');

  // Fantasy point system rules
  const fantasyRules = [
    {
      category: "Batting Points",
      rules: [
        { description: "Run", points: 1 },
        { description: "Boundary Bonus (Four)", points: 1 },
        { description: "Boundary Bonus (Six)", points: 2 },
        { description: "30+ Run Bonus", points: 4 },
        { description: "Half Century Bonus", points: 8 },
        { description: "Century Bonus", points: 16 },
        { description: "Dismissal for a Duck", points: -2 }
      ]
    },
    {
      category: "Bowling Points",
      rules: [
        { description: "Wicket", points: 25 },
        { description: "Bonus (LBW/Bowled)", points: 8 },
        { description: "3 Wicket Bonus", points: 4 },
        { description: "4 Wicket Bonus", points: 8 },
        { description: "5 Wicket Bonus", points: 16 },
        { description: "Maiden Over", points: 8 }
      ]
    },
    {
      category: "Fielding Points",
      rules: [
        { description: "Catch", points: 8 },
        { description: "Stumping", points: 12 },
        { description: "Run Out (Direct Hit)", points: 12 },
        { description: "Run Out (Thrower)", points: 6 },
        { description: "Run Out (Catcher)", points: 6 }
      ]
    },
    {
      category: "Other Points",
      rules: [
        { description: "Captain", points: "2x Points" },
        { description: "Vice-Captain", points: "1.5x Points" },
        { description: "Playing XI Bonus", points: 4 },
        { description: "Economy Rate (Below 5 RPO)", points: 6 },
        { description: "Economy Rate (5-5.99 RPO)", points: 4 },
        { description: "Economy Rate (6-7 RPO)", points: 2 },
        { description: "Economy Rate (7-8.99 RPO)", points: 0 },
        { description: "Economy Rate (9-10 RPO)", points: -2 },
        { description: "Economy Rate (10.01-11 RPO)", points: -4 },
        { description: "Economy Rate (Above 11 RPO)", points: -6 },
        { description: "Strike Rate (60-100)", points: 6 },
        { description: "Strike Rate (100-150)", points: 4 },
        { description: "Strike Rate (150-200)", points: 2 },
        { description: "Strike Rate (Above 200)", points: 0 }
      ]
    }
  ];

  // Fantasy guidelines
  const fantasyGuidelines = [
    {
      title: "Team Creation",
      points: [
        "Create your fantasy team within a budget of 100 credits",
        "Select exactly 11 players for your team",
        "Include a minimum of 1 wicket-keeper",
        "Include a minimum of 3 batsmen",
        "Include a minimum of 1 all-rounder",
        "Include a minimum of 3 bowlers",
        "Maximum of 8 players from any single team",
        "Select 1 Captain and 1 Vice-Captain"
      ]
    },
    {
      title: "Player Selection",
      points: [
        "Choose players from all 10 IPL teams",
        "Player prices are based on their performance and popularity",
        "Monitor player form and fitness before selecting",
        "Consider pitch conditions and team strategies",
        "Track player availability and injury updates"
      ]
    },
    {
      title: "Transfers",
      points: [
        "You can make unlimited transfers before the deadline",
        "After the deadline, you get limited transfers per match",
        "Use your transfers wisely based on team schedules",
        "Monitor player performance and make strategic changes",
        "Transfers cannot be reversed once confirmed"
      ]
    },
    {
      title: "Scoring",
      points: [
        "Points are calculated based on live match performance",
        "Captain gets 2x points, Vice-Captain gets 1.5x points",
        "Only players in your starting XI earn points",
        "Substitutes do not earn any points",
        "Points are updated in real-time during matches"
      ]
    },
    {
      title: "Prizes",
      points: [
        "Win exciting prizes based on your rank",
        "Daily, weekly, and season-long contests available",
        "Grand prizes for top performers",
        "Special prizes for best team names",
        "Prizes are subject to terms and conditions"
      ]
    }
  ];

  // Age verification handler
  const handleAgeVerification = () => {
    const age = parseInt(ageInput);
    if (!isNaN(age)) {
      setUserAge(age);
      setShowAgePopup(false);
    }
  };

  // Show popup on component mount
  useEffect(() => {
    setShowAgePopup(true);
  }, []);

  return (
    <FantasyContainer>
      {/* Age Verification Popup */}
      {showAgePopup && (
        <PopupOverlay>
          <PopupContent>
            <PopupIcon>🎮</PopupIcon>
            <PopupTitle>Age Verification</PopupTitle>
            <PopupDescription>
              To participate in IPL Fantasy Cricket, you must be 18 years or older.
              Please enter your age to continue.
            </PopupDescription>
            <AgeInputContainer>
              <AgeInput
                type="number"
                placeholder="Enter your age"
                value={ageInput}
                onChange={(e) => setAgeInput(e.target.value)}
                min="1"
                max="120"
              />
              <VerifyButton onClick={handleAgeVerification}>Verify</VerifyButton>
            </AgeInputContainer>
            <PopupNote>
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </PopupNote>
          </PopupContent>
        </PopupOverlay>
      )}

      {/* Under 18 Restriction Popup */}
      {userAge !== null && userAge < 18 && (
        <PopupOverlay>
          <PopupContent>
            <PopupIcon>🚫</PopupIcon>
            <PopupTitle>Age Restriction</PopupTitle>
            <PopupDescription>
              Sorry, you must be 18 years or older to participate in IPL Fantasy Cricket.
              Please come back when you're eligible!
            </PopupDescription>
            <RestrictionButton onClick={() => window.location.href = '/'}>
              Return to Home
            </RestrictionButton>
          </PopupContent>
        </PopupOverlay>
      )}

      {/* Main Content for eligible users */}
      {userAge !== null && userAge >= 18 && (
        <>
          <HeroSection>
            <HeroContent>
              <HeroTitle>IPL Fantasy Cricket</HeroTitle>
              <HeroSubtitle>Create Your Dream Team & Win Exciting Prizes!</HeroSubtitle>
              <HeroDescription>
                Experience the thrill of IPL like never before with our Fantasy Cricket game.
                Build your team, compete with friends, and win big!
              </HeroDescription>
              <CTAButtons>
                <PrimaryButton>Create Team</PrimaryButton>
                <SecondaryButton>Learn More</SecondaryButton>
              </CTAButtons>
            </HeroContent>
          </HeroSection>

          <Section>
            <SectionTitle>Fantasy Point System</SectionTitle>
            <RulesGrid>
              {fantasyRules.map((category, index) => (
                <RuleCard key={index}>
                  <RuleCategory>{category.category}</RuleCategory>
                  <RuleList>
                    {category.rules.map((rule, idx) => (
                      <RuleItem key={idx}>
                        <RuleDescription>{rule.description}</RuleDescription>
                        <RulePoints>{rule.points}</RulePoints>
                      </RuleItem>
                    ))}
                  </RuleList>
                </RuleCard>
              ))}
            </RulesGrid>
          </Section>

          <Section>
            <SectionTitle>How to Play</SectionTitle>
            <GuidelinesContainer>
              {fantasyGuidelines.map((guideline, index) => (
                <GuidelineCard key={index}>
                  <GuidelineTitle>{guideline.title}</GuidelineTitle>
                  <GuidelineList>
                    {guideline.points.map((point, idx) => (
                      <GuidelineItem key={idx}>
                        <BulletIcon>•</BulletIcon>
                        <PointText>{point}</PointText>
                      </GuidelineItem>
                    ))}
                  </GuidelineList>
                </GuidelineCard>
              ))}
            </GuidelinesContainer>
          </Section>

          <Section>
            <SectionTitle>Important Dates</SectionTitle>
            <DatesContainer>
              <DateCard>
                <DateLabel>Registration Opens</DateLabel>
                <DateValue>March 1, 2025</DateValue>
              </DateCard>
              <DateCard>
                <DateLabel>Team Creation Deadline</DateLabel>
                <DateValue>March 21, 2025</DateValue>
              </DateCard>
              <DateCard>
                <DateLabel>First Match</DateLabel>
                <DateValue>March 22, 2025</DateValue>
              </DateCard>
              <DateCard>
                <DateLabel>Season Ends</DateLabel>
                <DateValue>May 28, 2025</DateValue>
              </DateCard>
            </DatesContainer>
          </Section>

          <Section>
            <SectionTitle>Terms & Conditions</SectionTitle>
            <TermsContainer>
              <TermsText>
                By participating in IPL Fantasy Cricket, you agree to abide by the following terms:
              </TermsText>
              <TermsList>
                <TermsItem>• You must be 18 years or older to participate</TermsItem>
                <TermsItem>• Only one account per person is allowed</TermsItem>
                <TermsItem>• The organizer's decision is final and binding</TermsItem>
                <TermsItem>• Prizes are subject to applicable taxes</TermsItem>
                <TermsItem>• The organizer reserves the right to modify rules at any time</TermsItem>
                <TermsItem>• Participation is void where prohibited by law</TermsItem>
              </TermsList>
              <TermsLink href="https://en.wikipedia.org/wiki/Fantasy_sports_in_India" target="_blank">
                View Full Terms & Conditions
              </TermsLink>
            </TermsContainer>
          </Section>

          <Section>
            <ContactSection>
              <ContactTitle>Need Help?</ContactTitle>
              <ContactDescription>
                Have questions about IPL Fantasy Cricket? Our support team is here to help!
              </ContactDescription>
              <ContactButtons>
                <ContactButton href="mailto:Iplt20@gmail.com">Email Support</ContactButton>
                <ContactButton href="/FAQs">View FAQs</ContactButton>
              </ContactButtons>
            </ContactSection>
          </Section>
        </>
      )}
    </FantasyContainer>
  );
};

const FantasyContainer = styled.div`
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
  margin: 0 auto 30px;
`;

const CTAButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
`;

const PrimaryButton = styled.button`
  background-color: #ffcc00;
  color: #004c93;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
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

const SecondaryButton = styled.button`
  background-color: transparent;
  color: white;
  border: 2px solid white;
  padding: 13px 30px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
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

const RulesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const RuleCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const RuleCategory = styled.h3`
  margin: 0 0 20px;
  color: #004c93;
  font-size: 1.3rem;
  text-align: center;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background-color: #ffcc00;
  }
`;

const RuleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const RuleItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
`;

const RuleDescription = styled.div`
  color: #333;
`;

const RulePoints = styled.div`
  font-weight: bold;
  color: #004c93;
`;

const GuidelinesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const GuidelineCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const GuidelineTitle = styled.h3`
  margin: 0 0 20px;
  color: #004c93;
  font-size: 1.3rem;
  text-align: center;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background-color: #ffcc00;
  }
`;

const GuidelineList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const GuidelineItem = styled.div`
  display: flex;
  align-items: flex-start;
`;

const BulletIcon = styled.span`
  color: #004c93;
  margin-right: 10px;
  font-weight: bold;
`;

const PointText = styled.span`
  color: #333;
  line-height: 1.5;
`;

const DatesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const DateCard = styled.div`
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

const DateLabel = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
`;

const DateValue = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #004c93;
`;

const TermsContainer = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const TermsText = styled.p`
  color: #333;
  margin-bottom: 20px;
  line-height: 1.6;
`;

const TermsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const TermsItem = styled.div`
  color: #555;
  line-height: 1.5;
`;

const TermsLink = styled.a`
  color: #004c93;
  text-decoration: none;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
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

// Popup Styles
const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const PopupContent = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 40px;
  max-width: 500px;
  width: 90%;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const PopupIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 20px;
`;

const PopupTitle = styled.h2`
  font-size: 2rem;
  color: #004c93;
  margin-bottom: 15px;
`;

const PopupDescription = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 30px;
  line-height: 1.6;
`;

const AgeInputContainer = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-bottom: 20px;
`;

const AgeInput = styled.input`
  padding: 12px 15px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  width: 150px;
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const VerifyButton = styled.button`
  background-color: #004c93;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const RestrictionButton = styled.button`
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #c82333;
  }
`;

const PopupNote = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-top: 20px;
`;

export default Fantasy;