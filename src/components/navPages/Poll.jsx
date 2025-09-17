import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const Poll = () => {
  // Active polls data
  const [activePolls, setActivePolls] = useState([
    {
      id: 1,
      question: "Who will win IPL 2025?",
      options: [
        { id: 1, text: "Mumbai Indians", votes: 245, color: "#004BA0" },
        { id: 2, text: "Chennai Super Kings", votes: 189, color: "#F7E018" },
        { id: 3, text: "Royal Challengers Bangalore", votes: 312, color: "#EC1C24" },
        { id: 4, text: "Kolkata Knight Riders", votes: 156, color: "#3A225D" },
        { id: 5, text: "Other", votes: 98, color: "#666666" }
      ],
      totalVotes: 1000,
      userVoted: false,
      selectedOption: null
    },
    {
      id: 2,
      question: "Who is the best IPL captain of all time?",
      options: [
        { id: 1, text: "MS Dhoni", votes: 421, color: "#F7E018" },
        { id: 2, text: "Rohit Sharma", votes: 356, color: "#004BA0" },
        { id: 3, text: "Virat Kohli", votes: 289, color: "#EC1C24" },
        { id: 4, text: "Gautam Gambhir", votes: 134, color: "#3A225D" },
        { id: 5, text: "Other", votes: 80, color: "#666666" }
      ],
      totalVotes: 1280,
      userVoted: false,
      selectedOption: null
    },
    {
      id: 3,
      question: "Which IPL moment is the most iconic?",
      options: [
        { id: 1, text: "MS Dhoni's last ball six", votes: 387, color: "#F7E018" },
        { id: 2, text: "RCB's first title", votes: 298, color: "#EC1C24" },
        { id: 3, text: "KKR's 2012 triumph", votes: 245, color: "#3A225D" },
        { id: 4, text: "SRH's 2016 win", votes: 198, color: "#FF822A" },
        { id: 5, text: "GT's debut win", votes: 172, color: "#1B2133" }
      ],
      totalVotes: 1300,
      userVoted: false,
      selectedOption: null
    }
  ]);

  // Past polls data
  const [pastPolls, setPastPolls] = useState([
    {
      id: 101,
      question: "Who is the best overseas player in IPL history?",
      options: [
        { id: 1, text: "AB de Villiers", votes: 512, percentage: 45 },
        { id: 2, text: "Chris Gayle", votes: 287, percentage: 25 },
        { id: 3, text: "David Warner", votes: 229, percentage: 20 },
        { id: 4, text: "Kieron Pollard", votes: 112, percentage: 10 }
      ],
      totalVotes: 1140,
      closedDate: "15 May, 2025"
    },
    {
      id: 102,
      question: "Which is the best IPL venue?",
      options: [
        { id: 1, text: "Wankhede Stadium", votes: 423, percentage: 37 },
        { id: 2, text: "Chinnaswamy Stadium", votes: 341, percentage: 30 },
        { id: 3, text: "Eden Gardens", votes: 228, percentage: 20 },
        { id: 4, text: "Narendra Modi Stadium", votes: 148, percentage: 13 }
      ],
      totalVotes: 1140,
      closedDate: "10 May, 2025"
    }
  ]);

  // Handle vote submission
  const handleVote = (pollId, optionId) => {
    setActivePolls(prevPolls => 
      prevPolls.map(poll => {
        if (poll.id === pollId && !poll.userVoted) {
          const updatedOptions = poll.options.map(option => 
            option.id === optionId 
              ? { ...option, votes: option.votes + 1 } 
              : option
          );
          
          return {
            ...poll,
            options: updatedOptions,
            totalVotes: poll.totalVotes + 1,
            userVoted: true,
            selectedOption: optionId
          };
        }
        return poll;
      })
    );
  };

  // Calculate percentage for each option
  const calculatePercentage = (votes, totalVotes) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
  };

  return (
    <PollContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL Fan Polls</HeroTitle>
          <HeroSubtitle>Make Your Voice Heard!</HeroSubtitle>
          <HeroDescription>
            Vote on the hottest IPL topics and see what other fans think. 
            Your opinion matters!
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <SectionTitle>Active Polls</SectionTitle>
        <PollsGrid>
          {activePolls.map(poll => (
            <PollCard key={poll.id}>
              <PollQuestion>{poll.question}</PollQuestion>
              <PollOptions>
                {poll.options.map(option => (
                  <OptionContainer key={option.id}>
                    {poll.userVoted ? (
                      <ResultBar>
                        <OptionLabel>
                          <OptionColor color={option.color}></OptionColor>
                          <OptionText>{option.text}</OptionText>
                          <OptionVotes>{calculatePercentage(option.votes, poll.totalVotes)}%</OptionVotes>
                        </OptionLabel>
                        <ProgressBar>
                          <ProgressFill 
                            percentage={calculatePercentage(option.votes, poll.totalVotes)}
                            color={option.color}
                          ></ProgressFill>
                        </ProgressBar>
                      </ResultBar>
                    ) : (
                      <OptionButton 
                        onClick={() => handleVote(poll.id, option.id)}
                        color={option.color}
                      >
                        {option.text}
                      </OptionButton>
                    )}
                  </OptionContainer>
                ))}
              </PollOptions>
              <PollFooter>
                <TotalVotes>{poll.totalVotes} votes</TotalVotes>
                {poll.userVoted && (
                  <VoteConfirmation>You voted for: {
                    poll.options.find(opt => opt.id === poll.selectedOption)?.text
                  }</VoteConfirmation>
                )}
              </PollFooter>
            </PollCard>
          ))}
        </PollsGrid>
      </Section>

      <Section>
        <SectionTitle>Past Polls</SectionTitle>
        <PastPollsContainer>
          {pastPolls.map(poll => (
            <PastPollCard key={poll.id}>
              <PastPollHeader>
                <PastPollQuestion>{poll.question}</PastPollQuestion>
                <PollClosed>Closed on {poll.closedDate}</PollClosed>
              </PastPollHeader>
              <PastPollOptions>
                {poll.options.map(option => (
                  <PastPollOption key={option.id}>
                    <PastOptionLabel>
                      <PastOptionText>{option.text}</PastOptionText>
                      <PastOptionVotes>{option.percentage}%</PastOptionVotes>
                    </PastOptionLabel>
                    <PastProgressBar>
                      <PastProgressFill 
                        percentage={option.percentage}
                      ></PastProgressFill>
                    </PastProgressBar>
                  </PastPollOption>
                ))}
              </PastPollOptions>
              <PastPollFooter>
                <TotalVotes>{poll.totalVotes} total votes</TotalVotes>
              </PastPollFooter>
            </PastPollCard>
          ))}
        </PastPollsContainer>
      </Section>

      <Section>
        <SectionTitle>Suggest a Poll</SectionTitle>
        <SuggestPollContainer>
          <SuggestPollForm>
            <SuggestInput 
              type="text" 
              placeholder="Your poll question..." 
            />
            <SuggestTextarea 
              placeholder="Enter options (separated by commas)..." 
            />
            <SuggestButton>Submit Suggestion</SuggestButton>
          </SuggestPollForm>
        </SuggestPollContainer>
      </Section>

      <Section>
        <SectionTitle>How It Works</SectionTitle>
        <HowItWorksContainer>
          <StepCard>
            <StepNumber>1</StepNumber>
            <StepTitle>Vote</StepTitle>
            <StepDescription>Select your favorite option in any active poll</StepDescription>
          </StepCard>
          <StepCard>
            <StepNumber>2</StepNumber>
            <StepTitle>See Results</StepTitle>
            <StepDescription>View real-time results after you vote</StepDescription>
          </StepCard>
          <StepCard>
            <StepNumber>3</StepNumber>
            <StepTitle>Share</StepTitle>
            <StepDescription>Share polls with friends and see what they think</StepDescription>
          </StepCard>
          <StepCard>
            <StepNumber>4</StepNumber>
            <StepTitle>Suggest</StepTitle>
            <StepDescription>Suggest new poll topics for the community</StepDescription>
          </StepCard>
        </HowItWorksContainer>
      </Section>
    </PollContainer>
  );
};

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const progressFill = keyframes`
  from { width: 0; }
  to { width: ${props => props.percentage}%; }
`;

// Styled Components
const PollContainer = styled.div`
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

const PollsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
`;

const PollCard = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  animation: ${fadeIn} 0.5s ease-out;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const PollQuestion = styled.h3`
  margin: 0 0 25px;
  color: #333;
  font-size: 1.4rem;
  text-align: center;
`;

const PollOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
`;

const OptionContainer = styled.div``;

const OptionButton = styled.button`
  width: 100%;
  padding: 15px 20px;
  background-color: white;
  border: 2px solid ${props => props.color || '#004c93'};
  border-radius: 10px;
  color: ${props => props.color || '#004c93'};
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.color || '#004c93'};
    color: white;
    transform: translateY(-2px);
  }
`;

const ResultBar = styled.div`
  margin-bottom: 15px;
`;

const OptionLabel = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

const OptionColor = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: ${props => props.color};
  margin-right: 10px;
`;

const OptionText = styled.div`
  flex: 1;
  font-weight: 500;
  color: #333;
`;

const OptionVotes = styled.div`
  font-weight: bold;
  color: #004c93;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 12px;
  background-color: #f1f1f1;
  border-radius: 6px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background-color: ${props => props.color || '#004c93'};
  border-radius: 6px;
  width: ${props => props.percentage}%;
  animation: ${progressFill} 1s ease-out;
`;

const PollFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

const TotalVotes = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const VoteConfirmation = styled.div`
  background-color: #e8f5e9;
  color: #2e7d32;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
`;

const PastPollsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 30px;
`;

const PastPollCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  animation: ${fadeIn} 0.5s ease-out;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const PastPollHeader = styled.div`
  background-color: #004c93;
  color: white;
  padding: 20px;
`;

const PastPollQuestion = styled.h3`
  margin: 0 0 10px;
  font-size: 1.3rem;
`;

const PollClosed = styled.div`
  font-size: 0.9rem;
  opacity: 0.8;
`;

const PastPollOptions = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const PastPollOption = styled.div``;

const PastOptionLabel = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const PastOptionText = styled.div`
  font-weight: 500;
  color: #333;
`;

const PastOptionVotes = styled.div`
  font-weight: bold;
  color: #004c93;
`;

const PastProgressBar = styled.div`
  width: 100%;
  height: 10px;
  background-color: #f1f1f1;
  border-radius: 5px;
  overflow: hidden;
`;

const PastProgressFill = styled.div`
  height: 100%;
  background-color: #004c93;
  border-radius: 5px;
  width: ${props => props.percentage}%;
  animation: ${progressFill} 1s ease-out;
`;

const PastPollFooter = styled.div`
  padding: 0 20px 20px;
`;

const SuggestPollContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const SuggestPollForm = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const SuggestInput = styled.input`
  width: 100%;
  padding: 15px 20px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  margin-bottom: 20px;
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const SuggestTextarea = styled.textarea`
  width: 100%;
  padding: 15px 20px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  min-height: 120px;
  margin-bottom: 20px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const SuggestButton = styled.button`
  background-color: #004c93;
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const HowItWorksContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;

const StepCard = styled.div`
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
  margin: 0 0 10px;
  color: #333;
  font-size: 1.2rem;
`;

const StepDescription = styled.p`
  color: #666;
  line-height: 1.5;
`;

export default Poll;