import React, { useState } from 'react';
import styled from 'styled-components';

const PressRelease = () => {
  // Press releases data
  const pressReleases = [
    {
      id: 1,
      title: "IPL 2025 Schedule Announced: Tournament to Begin on March 22",
      date: "January 15, 2025",
      category: "Schedule",
      excerpt: "The Board of Control for Cricket in India (BCCI) has announced the complete schedule for IPL 2025, which will feature 70 league matches followed by playoffs.",
      content: "The Board of Control for Cricket in India (BCCI) today announced the complete schedule for the Indian Premier League (IPL) 2025 season. The tournament will commence on March 22, 2025, with the final scheduled for May 28, 2025.\n\nThe 15th edition of the IPL will feature 70 league matches followed by the playoffs. The opening match will be played between defending champions Chennai Super Kings and Mumbai Indians at the MA Chidambaram Stadium in Chennai.\n\nBCCI Secretary Jay Shah said, 'We are excited to bring the IPL 2025 season to cricket fans across the country. The schedule has been designed to ensure a fair and competitive tournament while considering player welfare and logistical requirements.'\n\nThe league stage will run from March 22 to May 19, followed by the playoffs from May 21 to May 28. The playoffs will follow the same format as previous years with Qualifier 1, Eliminator, Qualifier 2, and the Final.\n\nAll matches will be played across 10 venues, with each team playing 7 home matches. The Narendra Modi Stadium in Ahmedabad will host the final for the third consecutive year.\n\nThe IPL 2025 will also feature innovations in technology and fan engagement, including enhanced broadcast experiences and interactive fan zones at stadiums.",
      author: "BCCI Media Team",
      tags: ["Schedule", "IPL 2025", "BCCI"]
    },
    {
      id: 2,
      title: "IPL 2025 Player Retention List Announced",
      date: "November 20, 2024",
      category: "Teams",
      excerpt: "All 10 IPL teams have submitted their list of retained players ahead of the mega auction scheduled for December 2024.",
      content: "The Indian Premier League (IPL) has released the list of retained players by all 10 franchises for the 2025 season. Teams have retained a mix of experienced players and young talent ahead of the mega auction in December.\n\nChennai Super Kings have retained MS Dhoni, Ravindra Jadeja, and Ruturaj Gaikwad, while Mumbai Indians have retained Rohit Sharma, Jasprit Bumrah, and Suryakumar Yadav.\n\nRoyal Challengers Bangalore have retained Virat Kohli, Faf du Plessis, and Glenn Maxwell, while Kolkata Knight Riders have retained Andre Russell, Sunil Narine, and Varun Chakravarthy.\n\nDelhi Capitals have retained Rishabh Pant, Axar Patel, and Prithvi Shaw, and Gujarat Titans have retained Hardik Pandya, Rashid Khan, and Shubman Gill.\n\nLucknow Super Giants have retained KL Rahul, Marcus Stoinis, and Ravi Bishnoi, while Rajasthan Royals have retained Sanju Samson, Jos Buttler, and Yuzvendra Chahal.\n\nSunrisers Hyderabad have retained Bhuvneshwar Kumar, Abdul Samad, and Abhishek Sharma, and Punjab Kings have retained Shikhar Dhawan, Arshdeep Singh, and Harshal Patel.\n\nThe retention policy allows teams to retain up to 4 players ahead of the auction, with a total salary cap of ₹100 crore per team. The mega auction will be held in Dubai on December 15, 2024.",
      author: "IPL Media Team",
      tags: ["Retention", "Auction", "Teams"]
    },
    {
      id: 3,
      title: "IPL 2025 Mega Auction to be Held in Dubai",
      date: "October 10, 2024",
      category: "Auction",
      excerpt: "The BCCI has announced that the IPL 2025 mega auction will be held in Dubai on December 15, 2024, with 1166 players registered for the auction.",
      content: "The Board of Control for Cricket in India (BCCI) has confirmed that the IPL 2025 mega auction will be held in Dubai on December 15, 2024. This will be the first time the IPL auction will be held outside India since 2021.\n\nA total of 1166 players have registered for the auction, including 214 overseas players. The player list features 291 capped players, 875 uncapped players, and 830 players from associate nations.\n\nBCCI Secretary Jay Shah said, 'We are excited to bring the IPL auction to Dubai, which has excellent infrastructure and facilities. This decision reflects the global appeal of the IPL and our commitment to expanding the tournament's reach.'\n\nThe auction will be conducted by Hugh Edmeades, who has been the auctioneer for the IPL since its inception. The event will be broadcast live on Star Sports and streamed on the JioCinema app.\n\nEach team will have a purse of ₹100 crore for the auction. The base price for capped players has been set at ₹2 crore, while uncapped players have a base price of ₹20 lakh.\n\nThe auction will see teams looking to fill gaps in their squads after the retention process. With several big-name players available, the auction is expected to generate significant interest from fans and media.",
      author: "IPL Media Team",
      tags: ["Auction", "Dubai", "BCCI"]
    },
    {
      id: 4,
      title: "IPL 2025 Introduces Impact Player Rule",
      date: "February 28, 2025",
      category: "Rules",
      excerpt: "The IPL Governing Council has approved the Impact Player rule for IPL 2025, allowing teams to make tactical substitutions during matches.",
      content: "The IPL Governing Council has approved the introduction of the Impact Player rule for IPL 2025, aimed at increasing tactical flexibility and excitement in matches.\n\nUnder the new rule, each team will be allowed to substitute one player during the match. The Impact Player can be used as a like-for-like replacement for a batter, bowler, or all-rounder.\n\nThe Impact Player cannot bat or bowl if they replace a player who has already batted or bowled in the innings. The substitution can only be made before the start of an over, and the replaced player cannot return to the field.\n\nIPL Chairman Arun Dhumal said, 'The Impact Player rule will add a new dimension to IPL matches, allowing teams to adapt their strategies based on match situations. We believe this will make the tournament even more exciting for fans.'\n\nThe rule has been successfully tested in domestic tournaments and is expected to enhance the tactical aspects of T20 cricket. Teams will need to carefully consider when to use their Impact Player to maximize its impact on the game.\n\nThe Impact Player rule is part of several innovations introduced for IPL 2025, including enhanced DRS technology and improved player safety protocols.",
      author: "IPL Media Team",
      tags: ["Rules", "Impact Player", "Innovation"]
    },
    {
      id: 5,
      title: "IPL 2025 Prize Money Increased to ₹50 Crore",
      date: "March 10, 2025",
      category: "Prize Money",
      excerpt: "The BCCI has announced a 25% increase in prize money for IPL 2025, with the winners set to receive ₹50 crore.",
      content: "The Board of Control for Cricket in India (BCCI) has announced a significant increase in prize money for IPL 2025, with the winners set to receive ₹50 crore, up from ₹40 crore in 2024.\n\nThe runner-up will receive ₹25 crore, while the losing semi-finalists will get ₹12.5 crore each. The total prize money for the tournament has been increased to ₹125 crore, reflecting the growing commercial success of the IPL.\n\nBCCI Secretary Jay Shah said, 'The IPL has seen tremendous growth over the years, and we believe it's important to share this success with the teams. The increased prize money will provide additional resources for team development and player welfare.'\n\nThe prize money distribution also includes incentives for league stage performance. The team finishing at the top of the league table will receive ₹5 crore, while the second-placed team will get ₹3 crore.\n\nAdditionally, the IPL has announced special awards for individual performances, including Orange Cap for the highest run-scorer, Purple Cap for the highest wicket-taker, and Most Valuable Player. These awards come with cash prizes of ₹15 lakh each.\n\nThe increased prize money is a testament to the IPL's status as one of the most valuable sports leagues in the world, with a brand value estimated at over ₹90,000 crore.",
      author: "IPL Media Team",
      tags: ["Prize Money", "BCCI", "Teams"]
    },
    {
      id: 6,
      title: "IPL 2025 Launches Fan Engagement App",
      date: "March 1, 2025",
      category: "Technology",
      excerpt: "The IPL has launched a new mobile app to enhance fan engagement with real-time updates, interactive features, and exclusive content.",
      content: "The Indian Premier League (IPL) has launched a new mobile app designed to enhance fan engagement and provide a comprehensive digital experience for cricket enthusiasts.\n\nThe IPL Fan App, available on both iOS and Android platforms, offers real-time match updates, interactive scorecards, and exclusive behind-the-scenes content. The app also features a fantasy cricket league, allowing fans to create virtual teams and compete with friends.\n\nIPL Chairman Arun Dhumal said, 'We are constantly looking for ways to enhance the fan experience, and this new app is a significant step in that direction. It brings fans closer to the action and provides them with a platform to engage with their favorite teams and players.'\n\nKey features of the app include:\n- Live match streaming with multiple camera angles\n- Real-time score updates and ball-by-ball commentary\n- Interactive fan polls and quizzes\n- Exclusive interviews and press conferences\n- Virtual stadium tours and 360-degree views\n- Augmented reality features for an immersive experience\n\nThe app also integrates with social media platforms, allowing fans to share their experiences and connect with other cricket enthusiasts. The IPL has partnered with leading technology companies to ensure a seamless and engaging user experience.\n\nThe launch of the app is part of the IPL's broader digital strategy to expand its global reach and provide fans with innovative ways to engage with the tournament.",
      author: "IPL Media Team",
      tags: ["Technology", "App", "Fan Engagement"]
    },
    {
      id: 7,
      title: "IPL 2025 Announces Sustainability Initiative",
      date: "April 5, 2025",
      category: "Sustainability",
      excerpt: "The IPL has launched a comprehensive sustainability initiative aimed at reducing carbon footprint and promoting environmental responsibility.",
      content: "The Indian Premier League (IPL) has announced a comprehensive sustainability initiative aimed at reducing the tournament's carbon footprint and promoting environmental responsibility across all aspects of the tournament.\n\nThe initiative, titled 'Green IPL', includes measures such as waste management at stadiums, use of renewable energy, and promotion of public transportation for fans. The IPL has partnered with environmental organizations to implement these initiatives effectively.\n\nIPL Chairman Arun Dhumal said, 'As one of the most-watched sporting leagues in the world, we recognize our responsibility to lead by example in environmental sustainability. The Green IPL initiative is our commitment to making a positive impact on the environment and society.'\n\nKey components of the initiative include:\n- Installation of solar panels at stadiums to generate renewable energy\n- Implementation of waste segregation and recycling programs\n- Promotion of electric vehicles for team transportation\n- Water conservation measures at all venues\n- Tree plantation drives in host cities\n- Awareness campaigns for fans and stakeholders\n\nThe IPL has also committed to offsetting its carbon emissions through investments in renewable energy projects. The league will regularly publish sustainability reports to track progress and maintain transparency.\n\nThis initiative is part of the IPL's broader corporate social responsibility efforts, which also include community development programs and support for grassroots cricket.",
      author: "IPL Media Team",
      tags: ["Sustainability", "Environment", "Green IPL"]
    },
    {
      id: 8,
      title: "IPL 2025 Records Highest Viewership Numbers",
      date: "May 20, 2025",
      category: "Viewership",
      excerpt: "The IPL 2025 season has recorded its highest-ever viewership numbers, with over 600 million viewers tuning in for the league stage.",
      content: "The Indian Premier League (IPL) 2025 season has recorded its highest-ever viewership numbers, with over 600 million viewers tuning in for the league stage, marking a 15% increase from the previous year.\n\nAccording to data released by the IPL, the tournament has also seen a significant increase in digital engagement, with over 300 million views on the JioCinema app and 200 million views on Star Sports. The final match is expected to attract over 100 million viewers, potentially setting a new record for a cricket match.\n\nIPL Chairman Arun Dhumal said, 'These numbers are a testament to the growing popularity of the IPL and the quality of cricket on display. We are delighted that fans across the country and around the world are engaging with the tournament in record numbers.'\n\nThe IPL has also seen strong growth in international viewership, with the tournament now being broadcast in over 120 countries. The highest international viewership has been recorded in Australia, the United Kingdom, and the United States.\n\nThe increase in viewership has been attributed to several factors, including the competitive nature of the tournament, the presence of international stars, and the innovative broadcast experience. The IPL has also invested in regional language commentary to reach a wider audience.\n\nThe IPL's commercial success has also been evident, with the tournament generating over ₹5,000 crore in revenue from media rights, sponsorships, and other sources.",
      author: "IPL Media Team",
      tags: ["Viewership", "Records", "Media"]
    }
  ];

  // Categories for filtering
  const categories = ["All", "Schedule", "Teams", "Auction", "Rules", "Prize Money", "Technology", "Sustainability", "Viewership"];

  // State management
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRelease, setSelectedRelease] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter press releases based on selected category and search term
  const filteredReleases = pressReleases.filter(release => {
    const matchesCategory = selectedCategory === "All" || release.category === selectedCategory;
    const matchesSearch = release.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         release.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         release.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Handle release selection
  const handleReleaseClick = (release) => {
    setSelectedRelease(release);
  };

  // Close release modal
  const closeReleaseModal = () => {
    setSelectedRelease(null);
  };

  return (
    <PressReleaseContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL 2025 Press Releases</HeroTitle>
          <HeroSubtitle>Official Announcements and Updates</HeroSubtitle>
          <HeroDescription>
            Stay informed with the latest official announcements from the IPL Governing Council, teams, and stakeholders
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <PressHeader>
          <SectionTitle>Latest Press Releases</SectionTitle>
          <SearchContainer>
            <SearchInput
              type="text"
              placeholder="Search press releases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>
        </PressHeader>

        <CategoryFilter>
          {categories.map(category => (
            <CategoryButton
              key={category}
              active={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </CategoryButton>
          ))}
        </CategoryFilter>

        <ReleasesGrid>
          {filteredReleases.map(release => (
            <ReleaseCard key={release.id} onClick={() => handleReleaseClick(release)}>
              <ReleaseDate>{release.date}</ReleaseDate>
              <ReleaseCategory>{release.category}</ReleaseCategory>
              <ReleaseTitle>{release.title}</ReleaseTitle>
              <ReleaseExcerpt>{release.excerpt}</ReleaseExcerpt>
              <ReadMore>Read More</ReadMore>
            </ReleaseCard>
          ))}
        </ReleasesGrid>

        {filteredReleases.length === 0 && (
          <NoResults>
            <NoResultsIcon>🔍</NoResultsIcon>
            <NoResultsText>No press releases found matching your search</NoResultsText>
            <NoResultsSubtext>Try different keywords or categories</NoResultsSubtext>
          </NoResults>
        )}
      </Section>

      {/* Release Detail Modal */}
      {selectedRelease && (
        <ReleaseModal>
          <ModalOverlay onClick={closeReleaseModal}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalHeader>
                <ModalClose onClick={closeReleaseModal}>×</ModalClose>
                <ModalCategory>{selectedRelease.category}</ModalCategory>
                <ModalDate>{selectedRelease.date}</ModalDate>
              </ModalHeader>
              <ModalBody>
                <ModalTitle>{selectedRelease.title}</ModalTitle>
                <ModalAuthor>By {selectedRelease.author}</ModalAuthor>
                <ModalText>
                  {selectedRelease.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </ModalText>
                <TagsContainer>
                  {selectedRelease.tags.map(tag => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </TagsContainer>
              </ModalBody>
              <ModalFooter>
                <ShareButton>Share</ShareButton>
                <CloseModalButton onClick={closeReleaseModal}>Close</CloseModalButton>
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        </ReleaseModal>
      )}

      <Section>
        <NewsletterSection>
          <NewsletterContent>
            <NewsletterTitle>Subscribe to IPL Press Releases</NewsletterTitle>
            <NewsletterDescription>
              Get the latest official IPL announcements delivered directly to your inbox
            </NewsletterDescription>
            <NewsletterForm>
              <NewsletterInput
                type="email"
                placeholder="Enter your email address"
              />
              <NewsletterButton>Subscribe</NewsletterButton>
            </NewsletterForm>
          </NewsletterContent>
        </NewsletterSection>
      </Section>

      <Section>
        <MediaContactSection>
          <MediaContactContent>
            <MediaContactTitle>Media Contact</MediaContactTitle>
            <MediaContactDescription>
              For media inquiries, interview requests, or additional information, please contact the IPL Media Team
            </MediaContactDescription>
            <MediaContactDetails>
              <ContactItem>
                <ContactLabel>Email:</ContactLabel>
                <ContactValue>iplt20@gmail.com</ContactValue>
              </ContactItem>
              <ContactItem>
                <ContactLabel>Phone:</ContactLabel>
                <ContactValue>+91 22 6154 6789</ContactValue>
              </ContactItem>
              <ContactItem>
                <ContactLabel>Address:</ContactLabel>
                <ContactValue>IPL Media Center, Cricket center (Wankhede Stadium), Mumbai</ContactValue>
              </ContactItem>
            </MediaContactDetails>
          </MediaContactContent>
        </MediaContactSection>
      </Section>
    </PressReleaseContainer>
  );
};

const PressReleaseContainer = styled.div`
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

const PressHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
`;

const SearchContainer = styled.div`
  min-width: 300px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 20px;
  border-radius: 25px;
  border: 1px solid #ddd;
  font-size: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  &:focus {
    outline: none;
    border-color: #004c93;
  }
`;

const CategoryFilter = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const CategoryButton = styled.button`
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid #ddd;
  background-color: ${props => props.active ? '#004c93' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.active ? '#003670' : '#f0f0f0'};
  }
`;

const ReleasesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const ReleaseCard = styled.div`
  background-color: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const ReleaseDate = styled.div`
  color: #666;
  font-size: 0.9rem;
  padding: 20px 20px 0;
`;

const ReleaseCategory = styled.div`
  display: inline-block;
  background-color: #004c93;
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
  margin: 0 20px 15px;
`;

const ReleaseTitle = styled.h3`
  margin: 0 15px;
  padding: 0 20px;
  color: #333;
  font-size: 1.3rem;
  line-height: 1.4;
`;

const ReleaseExcerpt = styled.p`
  margin: 0 20px 20px;
  color: #555;
  line-height: 1.5;
`;

const ReadMore = styled.div`
  color: #004c93;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0 20px 20px;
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

// Release Modal Styles
const ReleaseModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1000;
`;

const ModalOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 15px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  position: relative;
  padding: 20px;
  border-bottom: 1px solid #eee;
`;

const ModalClose = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
`;

const ModalCategory = styled.div`
  color: #004c93;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const ModalDate = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const ModalBody = styled.div`
  padding: 20px;
`;

const ModalTitle = styled.h1`
  margin: 0 0 15px;
  color: #333;
  font-size: 2rem;
  line-height: 1.3;
`;

const ModalAuthor = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 20px;
`;

const ModalText = styled.div`
  color: #333;
  line-height: 1.6;
  
  p {
    margin-bottom: 15px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
`;

const Tag = styled.div`
  background-color: #f0f0f0;
  color: #333;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-top: 1px solid #eee;
`;

const ShareButton = styled.button`
  background-color: #004c93;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const CloseModalButton = styled.button`
  background-color: transparent;
  color: #004c93;
  border: 1px solid #004c93;
  padding: 10px 20px;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const NewsletterSection = styled.div`
  background: linear-gradient(to right, #004c93, #003670);
  border-radius: 15px;
  padding: 40px;
  color: white;
  text-align: center;
`;

const NewsletterContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
`;

const NewsletterTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 15px;
`;

const NewsletterDescription = styled.p`
  font-size: 1.1rem;
  margin-bottom: 30px;
  opacity: 0.9;
`;
const NewsletterForm = styled.form`
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
`;
const NewsletterInput = styled.input`
  padding: 12px 20px;
  border-radius: 25px;
  border: none;
  font-size: 1rem;
  width: 300px;
  
  &:focus {
    outline: none;
  }
`;
const NewsletterButton = styled.button`
  background-color: #ffcc00;
  color: #333;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #e6b800;
  }
`;
const MediaContactSection = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;
const MediaContactContent = styled.div`
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;
const MediaContactTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 15px;
  color: #004c93;
`;
const MediaContactDescription = styled.p`
  font-size: 1.1rem;
  margin-bottom: 30px;
  color: #555;
`;
const MediaContactDetails = styled.div`
  text-align: left;
`;
const ContactItem = styled.div`
  margin-bottom: 15px;
`;
const ContactLabel = styled.span`
  font-weight: 600;
  color: #333;
`;
const ContactValue = styled.span`
  margin-left: 10px;
  color: #666;
`;
export default PressRelease;
