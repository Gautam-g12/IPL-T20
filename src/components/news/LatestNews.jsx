import React, { useState } from 'react';
import styled from 'styled-components';

const LatestNews = () => {
  // News articles data
  const newsArticles = [
    {
      id: 1,
      title: "Ruturaj Gaikwad ruled out of IPL 2025, Ayush Badoni named replacement",
      category: "Injuries & Replacements",
      date: "May 15, 2025",
      time: "18:30 IST",
      image: "public/News/Ruturaj-Ayush.webp",
      excerpt: "Chennai Super Kings captain Ruturaj Gaikwad has been ruled out of the remainder of IPL 2025 due to a Elbow injury. The franchise has named Ayush Mhatre as his replacement.",
      content: "Chennai Super Kings have suffered a major blow as captain Ruturaj Gaikwad has been ruled out of the remainder of IPL 2025 due to a elbow injury sustained during training. The injury was confirmed after scans revealed a ligament tear that will require surgery and 3-4 months of rehabilitation.\n\nThe franchise has named young batter Ayush Mhatre as Gaikwad's replacement. Mhatre, who has been with the CSK setup since 2022, has shown promise in domestic cricket and was part of the India A team recently. CSK CEO Kasi Viswanathan expressed confidence in Mhatre's abilities and wished Gaikwad a speedy recovery.\n\nGaikwad had scored 496 runs in 14 matches this season at an average of 41.33 before the injury. His absence will be a significant setback for CSK's playoff aspirations.",
      author: "IPL Media Team",
      tags: ["CSK", "Ruturaj Gaikwad", "Ayush Mhatre", "Injury"]
    },
    {
      id: 2,
      title: "Jasprit Bumrah returns to Mumbai Indians after injury layoff",
      category: "Injuries & Replacements",
      date: "May 12, 2025",
      time: "16:45 IST",
      image: "public/News/jasprit-bumrah.webp",
      excerpt: "Mumbai Indians star pacer Jasprit Bumrah has been cleared to play after recovering from his back injury. He is expected to join the squad for the playoff matches.",
      content: "Mumbai Indians have received a major boost with the return of star pacer Jasprit Bumrah from injury. Bumrah, who had been sidelined with a back injury since March, has been cleared by the medical team and is expected to join the squad for the playoff matches.\n\nThe 30-year-old underwent rehabilitation at the National Cricket Academy in Bengaluru and has been bowling at full intensity in the nets. Mumbai Indians head coach Mark Boucher confirmed that Bumrah will be available for selection starting from Qualifier 1.\n\nBumrah's return strengthens Mumbai's bowling attack significantly. He had taken 15 wickets in 8 matches before his injury at an economy rate of 7.05. His experience and death-over skills will be crucial for Mumbai's playoff campaign.",
      author: "IPL Media Team",
      tags: ["MI", "Jasprit Bumrah", "Injury", "Comeback"]
    },
    {
      id: 3,
      title: "Rishabh Pant to miss Delhi Capitals' playoff matches due to hamstring injury",
      category: "Injuries & Replacements",
      date: "May 10, 2025",
      time: "14:20 IST",
      image: "public/News/Rishabh_Pant.webp",
      excerpt: "Delhi Capitals wicket-keeper batter Rishabh Pant has been ruled out of the remainder of IPL 2025 due to a hamstring injury. Abishek Porel has been named as his replacement.",
      content: "Delhi Capitals have suffered a setback as wicket-keeper batter Rishabh Pant has been ruled out of the remainder of IPL 2025 due to a grade 2 hamstring injury sustained during the match against Kolkata Knight Riders. The injury was confirmed after scans, and Pant will require 4-6 weeks of rehabilitation.\n\nThe franchise has named young wicket-keeper batter Abishek Porel as Pant's replacement. Porel, who has been impressive in domestic cricket, was part of the India Under-19 World Cup winning team. Delhi Capitals director of cricket Sourav Ganguly expressed disappointment at losing Pant but expressed confidence in Porel's abilities.\n\nPant had scored 542 runs in 14 matches this season at an average of 47.56 and a strike rate of 151.58. His absence will be a significant blow to Delhi's batting lineup.",
      author: "IPL Media Team",
      tags: ["DC", "Rishabh Pant", "Abishek Porel", "Injury"]
    },
    {
      id: 4,
      title: "KL Rahul to miss Lucknow Super Giants' playoff matches with thigh injury",
      category: "Injuries & Replacements",
      date: "May 8, 2025",
      time: "12:15 IST",
      image: "public/News/KL-RAHUL.webp",
      excerpt: "Lucknow Super Giants captain KL Rahul has been ruled out of the remainder of IPL 2025 due to a thigh injury. Deepak Hooda has been named as his replacement.",
      content: "Lucknow Super Giants have been dealt a major blow as captain KL Rahul has been ruled out of the remainder of IPL 2025 due to a thigh injury sustained during the match against Royal Challengers Bangalore. The injury was confirmed after scans revealed a muscle tear that will require 6-8 weeks of rehabilitation.\n\nThe franchise has named all-rounder Deepak Hooda as Rahul's replacement. Hooda, who has been with LSG since 2022, has been in good form this season with both bat and ball. LSG mentor Gautam Gambhir expressed disappointment at losing Rahul but expressed confidence in Hooda's leadership abilities.\n\nRahul had scored 612 runs in 14 matches this season at an average of 51.00. His absence will be a significant setback for LSG's playoff campaign, and Hooda will be expected to take over the captaincy duties.",
      author: "IPL Media Team",
      tags: ["LSG", "KL Rahul", "Deepak Hooda", "Injury"]
    },
    {
      id: 5,
      title: "Shreyas Iyer returns to Kolkata Knight Riders after recovering from back injury",
      category: "Injuries & Replacements",
      date: "May 5, 2025",
      time: "11:30 IST",
      image: "public/News/Shreyas.webp",
      excerpt: "Kolkata Knight Riders captain Shreyas Iyer has been cleared to play after recovering from his back injury. He is expected to lead the team in the playoff matches.",
      content: "Kolkata Knight Riders have received a boost with the return of captain Shreyas Iyer from injury. Iyer, who had been sidelined with a back injury since April, has been cleared by the medical team and is expected to lead the team in the playoff matches.\n\nThe 29-year-old underwent rehabilitation at the National Cricket Academy in Bengaluru and has been batting and fielding at full intensity in the nets. KKR coach Chandrakant Pandit confirmed that Iyer will be available for selection starting from the Eliminator.\n\nIyer's return strengthens KKR's batting lineup significantly. He had scored 425 runs in 10 matches before his injury at an average of 42.50. His leadership and experience will be crucial for KKR's playoff campaign.",
      author: "IPL Media Team",
      tags: ["KKR", "Shreyas Iyer", "Injury", "Comeback"]
    },
    {
      id: 6,
      title: "IPL 2026 Auction to be held in Dubai on December 15, 2025",
      category: "Auction News",
      date: "May 18, 2025",
      time: "17:00 IST",
      image: "public/News/Dubai.webp",
      excerpt: "The BCCI has announced that the IPL 2026 mega auction will be held in Dubai on December 15, 2025. A total of 1166 players have registered for the auction.",
      content: "The Board of Control for Cricket in India (BCCI) has announced that the IPL 2026 mega auction will be held in Dubai on December 15, 2025. This will be the first time that the IPL auction will be held outside India since 2021.\n\nA total of 1166 players have registered for the auction, including 214 overseas players. The player list features 291 capped players, 875 uncapped players, and 830 players from associate nations. The base price for the auction has been set at ₹20 lakhs.\n\nEach team will have a purse of ₹100 crore for the auction. The BCCI has also announced that there will be a mini-auction before the start of IPL 2026 for teams to fill any remaining slots in their squad.",
      author: "IPL Media Team",
      tags: ["IPL 2026", "Auction", "Dubai", "BCCI"]
    },
    {
      id: 7,
      title: "David Warner announces retirement from IPL after 2025 season",
      category: "Retirement News",
      date: "May 14, 2025",
      time: "19:45 IST",
      image: "public/News/Warner.jpg",
      excerpt: "Delhi Capitals opener David Warner has announced that he will retire from the IPL after the conclusion of the 2025 season. The Australian batter has had a stellar IPL career spanning 15 seasons.",
      content: "Delhi Capitals opener David Warner has announced that he will retire from the IPL after the conclusion of the 2025 season. The Australian batter made the announcement after Delhi's final league match against Mumbai Indians.\n\nWarner, who has been one of the most successful overseas players in IPL history, expressed gratitude to all the franchises he has played for and the fans who have supported him throughout his journey. 'It's been an incredible 15 years in the IPL, and I'm grateful for all the opportunities I've had,' Warner said in a press conference.\n\nWarner has scored 6141 runs in 184 IPL matches at an average of 41.36 and a strike rate of 140.15. He has won the IPL title twice with Sunrisers Hyderabad (2016) and Delhi Capitals (2020). He has also won the Orange Cap three times (2015, 2017, 2019).",
      author: "IPL Media Team",
      tags: ["David Warner", "Retirement", "DC", "IPL"]
    },
    {
      id: 8,
      title: "IPL 2025 Final to be played at Narendra Modi Stadium on May 28",
      category: "Match Schedule",
      date: "May 16, 2025",
      time: "15:30 IST",
      image: "public/Stadium/Narendra-Modi-Stadium-1.jpg",
      excerpt: "The IPL 2025 final will be played at the Narendra Modi Stadium in Ahmedabad on May 28. The BCCI has announced that the stadium will be at 100% capacity for the final.",
      content: "The Board of Control for Cricket in India (BCCI) has announced that the IPL 2025 final will be played at the Narendra Modi Stadium in Ahmedabad on May 28. The stadium will be at 100% capacity for the final, allowing over 1,32,000 spectators to witness the grand finale.\n\nThe BCCI has also announced that tickets for the final will go on sale from May 20. The ticket prices will range from ₹1500 to ₹25,000, with special packages for hospitality.\n\nThe Narendra Modi Stadium has previously hosted IPL finals in 2022, 2023, and 2024. The stadium is known for its world-class facilities and electrifying atmosphere. The BCCI has also announced that there will be a special opening ceremony before the final, featuring performances by top Bollywood artists and international music acts.",
      author: "IPL Media Team",
      tags: ["IPL 2025", "Final", "Narendra Modi Stadium", "Ahmedabad"]
    }
  ];

  // Categories for filtering
  const categories = ["All", "Injuries & Replacements", "Auction News", "Retirement News", "Match Schedule"];

  // State management
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter articles based on selected category and search term
  const filteredArticles = newsArticles.filter(article => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Handle article selection
  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  // Close article detail modal
  const closeArticleModal = () => {
    setSelectedArticle(null);
  };

  return (
    <NewsContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL Latest News</HeroTitle>
          <HeroSubtitle>Stay Updated with All IPL 2025/2026 Developments</HeroSubtitle>
          <HeroDescription>
            Get the latest news on player injuries, replacements, transfers, and all IPL updates
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <NewsHeader>
          <SectionTitle>Latest News</SectionTitle>
          <SearchContainer>
            <SearchInput
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>
        </NewsHeader>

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

        <NewsGrid>
          {filteredArticles.map(article => (
            <NewsCard key={article.id} onClick={() => handleArticleClick(article)}>
              <NewsImage>
                <img src={article.image} alt={article.title} />
                <CategoryBadge>{article.category}</CategoryBadge>
              </NewsImage>
              <NewsContent>
                <NewsMeta>
                  <NewsDate>{article.date} | {article.time}</NewsDate>
                  <NewsAuthor>By {article.author}</NewsAuthor>
                </NewsMeta>
                <NewsTitle>{article.title}</NewsTitle>
                <NewsExcerpt>{article.excerpt}</NewsExcerpt>
                <ReadMore>Read More</ReadMore>
              </NewsContent>
            </NewsCard>
          ))}
        </NewsGrid>

        {filteredArticles.length === 0 && (
          <NoResults>
            <NoResultsIcon>🔍</NoResultsIcon>
            <NoResultsText>No news found matching your search</NoResultsText>
            <NoResultsSubtext>Try different keywords or categories</NoResultsSubtext>
          </NoResults>
        )}
      </Section>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <ArticleModal>
          <ModalOverlay onClick={closeArticleModal}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
              <ModalHeader>
                <ModalClose onClick={closeArticleModal}>×</ModalClose>
                <ModalCategory>{selectedArticle.category}</ModalCategory>
                <ModalDate>{selectedArticle.date} | {selectedArticle.time}</ModalDate>
              </ModalHeader>
              <ModalImage>
                <img src={selectedArticle.image} alt={selectedArticle.title} />
              </ModalImage>
              <ModalBody>
                <ModalTitle>{selectedArticle.title}</ModalTitle>
                <ModalAuthor>By {selectedArticle.author}</ModalAuthor>
                <ModalText>
                  {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </ModalText>
                <TagsContainer>
                  {selectedArticle.tags.map(tag => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </TagsContainer>
              </ModalBody>
              <ModalFooter>
                <ShareButton>Share</ShareButton>
                <CloseModalButton onClick={closeArticleModal}>Close</CloseModalButton>
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        </ArticleModal>
      )}

      <Section>
        <TrendingSection>
          <SectionTitle>Trending Topics</SectionTitle>
          <TrendingTopics>
            <TrendingTopic>
              <TrendingNumber>1</TrendingNumber>
              <TrendingText>Ruturaj Gaikwad Injury</TrendingText>
            </TrendingTopic>
            <TrendingTopic>
              <TrendingNumber>2</TrendingNumber>
              <TrendingText>Bumrah Comeback</TrendingText>
            </TrendingTopic>
            <TrendingTopic>
              <TrendingNumber>3</TrendingNumber>
              <TrendingText>Pant Ruled Out</TrendingText>
            </TrendingTopic>
            <TrendingTopic>
              <TrendingNumber>4</TrendingNumber>
              <TrendingText>KL Rahul Injury</TrendingText>
            </TrendingTopic>
            <TrendingTopic>
              <TrendingNumber>5</TrendingNumber>
              <TrendingText>Warner Retirement</TrendingText>
            </TrendingTopic>
          </TrendingTopics>
        </TrendingSection>
      </Section>

      <Section>
        <NewsletterSection>
          <NewsletterContent>
            <NewsletterTitle>Subscribe to IPL News</NewsletterTitle>
            <NewsletterDescription>
              Get the latest IPL news and updates delivered directly to your inbox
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
    </NewsContainer>
  );
};

const NewsContainer = styled.div`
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

const NewsHeader = styled.div`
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
  margin-bottom: 40px;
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

const NewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const NewsCard = styled.div`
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

const NewsImage = styled.div`
  position: relative;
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

const CategoryBadge = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #004c93;
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const NewsContent = styled.div`
  padding: 20px;
`;

const NewsMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;
`;

const NewsDate = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const NewsAuthor = styled.div`
  color: #666;
  font-size: 0.9rem;
`;

const NewsTitle = styled.h3`
  margin: 0 0 10px;
  color: #333;
  font-size: 1.3rem;
  line-height: 1.4;
`;

const NewsExcerpt = styled.p`
  margin: 0 0 15px;
  color: #555;
  line-height: 1.5;
`;

const ReadMore = styled.div`
  color: #004c93;
  font-weight: 600;
  font-size: 0.9rem;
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

// Article Modal Styles
const ArticleModal = styled.div`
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

const ModalImage = styled.div`
  img {
    width: 100%;
    height: auto;
    display: block;
  }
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

const TrendingSection = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const TrendingTopics = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const TrendingTopic = styled.div`
  display: flex;
  align-items: center;
  padding: 15px;
  border-radius: 10px;
  background-color: #f8f9fa;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-3px);
    background-color: #f0f0f0;
  }
`;

const TrendingNumber = styled.div`
  width: 30px;
  height: 30px;
  background-color: #ffcc00;
  color: #004c93;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin-right: 15px;
`;

const TrendingText = styled.div`
  font-weight: 600;
  color: #333;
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
  gap: 15px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  padding: 15px 20px;
  border-radius: 5px;
  border: none;
  font-size: 1rem;
`;

const NewsletterButton = styled.button`
  background-color: #ffcc00;
  color: #004c93;
  border: none;
  padding: 15px 30px;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #ffd633;
  }
`;

export default LatestNews;