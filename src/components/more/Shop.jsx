import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Shop = () => {
  // Mock product data
  const productsData = [
    // Jerseys
    {
      id: 1,
      name: "Home Jersey 2025",
      team: "Mumbai Indians",
      category: "Jerseys",
      price: 2499,
      image: "./Shop/mi-jersey.jpg",
      description: "Official home jersey for IPL 2025 season",
      premium: false,
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 2,
      name: "Away Jersey 2025",
      team: "Chennai Super Kings",
      category: "Jerseys",
      price: 2499,
      image: "/Shop/CSK-jersey.webp",
      description: "Official away jersey for IPL 2025 season",
      premium: false,
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 3,
      name: "Third Jersey 2025",
      team: "Royal Challengers Bangalore",
      category: "Jerseys",
      price: 2799,
      image: "./Shop/RCB-jersey.webp",
      description: "Limited edition third jersey for IPL 2025 season",
      premium: true,
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    
    // Caps
    {
      id: 4,
      name: "Team Cap",
      team: "Gujarat Titans",
      category: "Caps",
      price: 599,
      image: "https://i.imgur.com/gt-cap.jpg",
      description: "Official team cap with embroidered logo",
      premium: false,
      sizes: ["One Size"]
    },
    {
      id: 5,
      name: "Vintage Cap",
      team: "Kolkata Knight Riders",
      category: "Caps",
      price: 799,
      image: "https://i.imgur.com/kkr-cap.jpg",
      description: "Vintage style cap with retro logo",
      premium: true,
      sizes: ["One Size"]
    },
    
    // Accessories
    {
      id: 6,
      name: "Team Scarf",
      team: "Delhi Capitals",
      category: "Accessories",
      price: 799,
      image: "https://i.imgur.com/dc-scarf.jpg",
      description: "Official team scarf with team colors",
      premium: false,
      sizes: ["One Size"]
    },
    {
      id: 7,
      name: "Water Bottle",
      team: "Rajasthan Royals",
      category: "Accessories",
      price: 699,
      image: "https://i.imgur.com/rr-bottle.jpg",
      description: "Insulated water bottle with team logo",
      premium: false,
      sizes: ["One Size"]
    },
    {
      id: 8,
      name: "Backpack",
      team: "Sunrisers Hyderabad",
      category: "Accessories",
      price: 1999,
      image: "https://i.imgur.com/srh-backpack.jpg",
      description: "Premium backpack with multiple compartments",
      premium: true,
      sizes: ["One Size"]
    },
    
    // Signed Products
    {
      id: 9,
      name: "Signed Bat",
      team: "Mumbai Indians",
      category: "Signed Products",
      price: 24999,
      image: "https://i.imgur.com/mi-bat.jpg",
      description: "Cricket bat signed by Rohit Sharma",
      premium: true,
      sizes: ["One Size"],
      signedBy: "Rohit Sharma"
    },
    {
      id: 10,
      name: "Signed Jersey",
      team: "Chennai Super Kings",
      category: "Signed Products",
      price: 19999,
      image: "https://i.imgur.com/csk-signed.jpg",
      description: "Jersey signed by MS Dhoni",
      premium: true,
      sizes: ["M", "L", "XL"],
      signedBy: "MS Dhoni"
    },
    {
      id: 11,
      name: "Signed Ball",
      team: "Royal Challengers Bangalore",
      category: "Signed Products",
      price: 14999,
      image: "https://i.imgur.com/rcb-ball.jpg",
      description: "Match ball signed by Virat Kohli",
      premium: true,
      sizes: ["One Size"],
      signedBy: "Virat Kohli"
    },
    
    // Premium Collectibles
    {
      id: 12,
      name: "Champion Trophy Replica",
      team: "All Teams",
      category: "Collectibles",
      price: 9999,
      image: "https://i.imgur.com/trophy.jpg",
      description: "Replica of IPL trophy with wooden base",
      premium: true,
      sizes: ["One Size"]
    },
    {
      id: 13,
      name: "Team Flag",
      team: "Lucknow Super Giants",
      category: "Collectibles",
      price: 1299,
      image: "https://i.imgur.com/lsg-flag.jpg",
      description: "Official team flag with pole",
      premium: false,
      sizes: ["One Size"]
    },
    
    // Fan Gear
    {
      id: 14,
      name: "Team T-Shirt",
      team: "Punjab Kings",
      category: "Fan Gear",
      price: 899,
      image: "https://i.imgur.com/pbks-tshirt.jpg",
      description: "Casual team t-shirt for fans",
      premium: false,
      sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
      id: 15,
      name: "Hoodie",
      team: "Gujarat Titans",
      category: "Fan Gear",
      price: 1899,
      image: "https://i.imgur.com/gt-hoodie.jpg",
      description: "Premium hoodie with team logo",
      premium: true,
      sizes: ["S", "M", "L", "XL", "XXL"]
    }
  ];

  // Teams data
  const teams = [
    "All Teams",
    "Mumbai Indians",
    "Chennai Super Kings",
    "Royal Challengers Bangalore",
    "Kolkata Knight Riders",
    "Delhi Capitals",
    "Gujarat Titans",
    "Lucknow Super Giants",
    "Rajasthan Royals",
    "Sunrisers Hyderabad",
    "Punjab Kings"
  ];

  // Categories data
  const categories = [
    "All Categories",
    "Jerseys",
    "Caps",
    "Accessories",
    "Signed Products",
    "Collectibles",
    "Fan Gear"
  ];

  // State management
  const [products] = useState(productsData);
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [selectedTeam, setSelectedTeam] = useState("All Teams");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Filter products based on selected team and category
  useEffect(() => {
    let result = productsData;
    
    if (selectedTeam !== "All Teams") {
      result = result.filter(product => product.team === selectedTeam);
    }
    
    if (selectedCategory !== "All Categories") {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(result);
  }, [selectedTeam, selectedCategory]);

  // Add product to cart
  const addToCart = (product) => {
    if (!selectedSize && product.sizes.length > 1) {
      alert("Please select a size");
      return;
    }
    
    const cartItem = {
      ...product,
      size: selectedSize || product.sizes[0],
      quantity: quantity
    };
    
    setCart([...cart, cartItem]);
    setSelectedProduct(null);
    setSelectedSize("");
    setQuantity(1);
    
    // Show success message
    alert(`${product.name} added to cart!`);
  };

  // Remove item from cart
  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  // Calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Handle checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }
    
    alert("Checkout functionality would be implemented here");
    // In a real app, this would redirect to a checkout page
  };

  return (
    <ShopContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>IPL Official Merchandise Store</HeroTitle>
          <HeroSubtitle>Show Your Support for Your Favorite Team</HeroSubtitle>
          <HeroDescription>
            Shop for official IPL jerseys, caps, accessories, signed memorabilia, and more
          </HeroDescription>
        </HeroContent>
      </HeroSection>

      <Section>
        <FiltersContainer>
          <FilterGroup>
            <FilterLabel>Filter by Team:</FilterLabel>
            <TeamFilter>
              {teams.map(team => (
                <TeamButton
                  key={team}
                  active={selectedTeam === team}
                  onClick={() => setSelectedTeam(team)}
                >
                  {team}
                </TeamButton>
              ))}
            </TeamFilter>
          </FilterGroup>
          
          <FilterGroup>
            <FilterLabel>Filter by Category:</FilterLabel>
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
          </FilterGroup>
        </FiltersContainer>
      </Section>

      <Section>
        <ProductsHeader>
          <SectionTitle>Official IPL Merchandise</SectionTitle>
          <ProductCount>{filteredProducts.length} products</ProductCount>
        </ProductsHeader>
        
        <ProductsGrid>
          {filteredProducts.map(product => (
            <ProductCard key={product.id}>
              <ProductImage>
                <img src={product.image} alt={product.name} />
                {product.premium && <PremiumBadge>Premium</PremiumBadge>}
              </ProductImage>
              <ProductInfo>
                <ProductTeam>{product.team}</ProductTeam>
                <ProductName>{product.name}</ProductName>
                <ProductDescription>{product.description}</ProductDescription>
                {product.signedBy && (
                  <SignedBy>Signed by: {product.signedBy}</SignedBy>
                )}
                <ProductPrice>₹{product.price.toLocaleString('en-IN')}</ProductPrice>
                <SizeSelector>
                  {product.sizes.length > 1 && (
                    <>
                      <SizeLabel>Size:</SizeLabel>
                      <SizeSelect 
                        value={selectedSize} 
                        onChange={(e) => setSelectedSize(e.target.value)}
                      >
                        {product.sizes.map(size => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </SizeSelect>
                    </>
                  )}
                </SizeSelector>
                <AddToCartButton onClick={() => setSelectedProduct(product)}>
                  Add to Cart
                </AddToCartButton>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </Section>

      <Section>
        <PremiumSection>
          <SectionTitle>Premium Collection</SectionTitle>
          <PremiumDescription>
            Exclusive signed memorabilia and limited edition collectibles for the ultimate IPL fan
          </PremiumDescription>
          
          <PremiumProducts>
            {productsData
              .filter(product => product.premium)
              .slice(0, 4)
              .map(product => (
                <PremiumProductCard key={product.id}>
                  <PremiumImage>
                    <img src={product.image} alt={product.name} />
                  </PremiumImage>
                  <PremiumInfo>
                    <PremiumTeam>{product.team}</PremiumTeam>
                    <PremiumName>{product.name}</PremiumName>
                    <PremiumPrice>₹{product.price.toLocaleString('en-IN')}</PremiumPrice>
                    <ViewButton onClick={() => setSelectedProduct(product)}>
                      View Details
                    </ViewButton>
                  </PremiumInfo>
                </PremiumProductCard>
              ))}
          </PremiumProducts>
        </PremiumSection>
      </Section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal>
          <ModalContent>
            <CloseButton onClick={() => setSelectedProduct(null)}>×</CloseButton>
            <ModalImage>
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </ModalImage>
            <ModalInfo>
              <ModalTeam>{selectedProduct.team}</ModalTeam>
              <ModalName>{selectedProduct.name}</ModalName>
              <ModalDescription>{selectedProduct.description}</ModalDescription>
              {selectedProduct.signedBy && (
                <ModalSigned>Signed by: {selectedProduct.signedBy}</ModalSigned>
              )}
              <ModalPrice>₹{selectedProduct.price.toLocaleString('en-IN')}</ModalPrice>
              
              {selectedProduct.sizes.length > 1 && (
                <SizeSelector>
                  <SizeLabel>Size:</SizeLabel>
                  <SizeSelect 
                    value={selectedSize} 
                    onChange={(e) => setSelectedSize(e.target.value)}
                  >
                    {selectedProduct.sizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </SizeSelect>
                </SizeSelector>
              )}
              
              <QuantitySelector>
                <QuantityLabel>Quantity:</QuantityLabel>
                <QuantityInput 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={quantity} 
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                />
              </QuantitySelector>
              
              <ModalButtons>
                <AddToCartButton onClick={() => addToCart(selectedProduct)}>
                  Add to Cart
                </AddToCartButton>
                <CloseModalButton onClick={() => setSelectedProduct(null)}>
                  Continue Shopping
                </CloseModalButton>
              </ModalButtons>
            </ModalInfo>
          </ModalContent>
        </ProductModal>
      )}

      {/* Shopping Cart Sidebar */}
      <CartSidebar show={showCart}>
        <CartHeader>
          <CartTitle>Your Cart</CartTitle>
          <CloseCartButton onClick={() => setShowCart(false)}>×</CloseCartButton>
        </CartHeader>
        
        <CartItems>
          {cart.length === 0 ? (
            <EmptyCart>Your cart is empty</EmptyCart>
          ) : (
            cart.map((item, index) => (
              <CartItem key={index}>
                <CartItemInfo>
                  <CartItemName>{item.name}</CartItemName>
                  <CartItemDetails>
                    {item.size && <span>Size: {item.size}</span>}
                    <span>Qty: {item.quantity}</span>
                  </CartItemDetails>
                  <CartItemPrice>₹{(item.price * item.quantity).toLocaleString('en-IN')}</CartItemPrice>
                </CartItemInfo>
                <RemoveButton onClick={() => removeFromCart(index)}>Remove</RemoveButton>
              </CartItem>
            ))
          )}
        </CartItems>
        
        {cart.length > 0 && (
          <>
            <CartTotal>
              <TotalLabel>Total:</TotalLabel>
              <TotalPrice>₹{calculateTotal().toLocaleString('en-IN')}</TotalPrice>
            </CartTotal>
            <CheckoutButton onClick={handleCheckout}>Proceed to Checkout</CheckoutButton>
          </>
        )}
      </CartSidebar>

      {/* Floating Cart Button */}
      <FloatingCartButton onClick={() => setShowCart(true)}>
        <CartIcon>🛒</CartIcon>
        {cart.length > 0 && <CartBadge>{cart.length}</CartBadge>}
      </FloatingCartButton>
    </ShopContainer>
  );
};

const ShopContainer = styled.div`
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

const FiltersContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 60px;
`;

const FilterGroup = styled.div``;

const FilterLabel = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
`;

const TeamFilter = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TeamButton = styled.button`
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

const ProductsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const ProductCount = styled.div`
  color: #666;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
`;

const ProductCard = styled.div`
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ProductImage = styled.div`
  position: relative;
  height: 250px;
  overflow: hidden;
  
  img {
    width: 80%;
    height: 80%;
    padding: 10%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const PremiumBadge = styled.div`
  position: absolute;
  top: 15px;
  right: 15px;
  background-color: #ffcc00;
  color: #004c93;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const ProductInfo = styled.div`
  padding: 20px;
`;

const ProductTeam = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const ProductName = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const ProductDescription = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 15px;
  line-height: 1.4;
`;

const SignedBy = styled.div`
  color: #004c93;
  font-weight: 500;
  font-size: 0.9rem;
  margin-bottom: 15px;
`;

const ProductPrice = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #004c93;
  margin-bottom: 15px;
`;

const SizeSelector = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
`;

const SizeLabel = styled.div`
  margin-right: 10px;
  color: #333;
`;

const SizeSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: white;
  color: #333;
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #004c93;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const PremiumSection = styled.div`
  background-color: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 60px;
`;

const PremiumDescription = styled.div`
  text-align: center;
  color: #666;
  margin-bottom: 40px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const PremiumProducts = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;

const PremiumProductCard = styled.div`
  background-color: #f8f9fa;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const PremiumImage = styled.div`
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

const PremiumInfo = styled.div`
  padding: 20px;
  text-align: center;
`;

const PremiumTeam = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const PremiumName = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const PremiumPrice = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #004c93;
  margin-bottom: 15px;
`;

const ViewButton = styled.button`
  padding: 8px 16px;
  background-color: transparent;
  color: #004c93;
  border: 1px solid #004c93;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #004c93;
    color: white;
  }
`;

// Product Modal Styles
const ProductModal = styled.div`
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

const ModalContent = styled.div`
  background-color: white;
  border-radius: 15px;
  max-width: 800px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  
  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 1;
`;

const ModalImage = styled.div`
  flex: 1;
  padding: 20px;
  
  img {
    width: 100%;
    border-radius: 10px;
  }
  
  @media (min-width: 768px) {
    max-width: 50%;
  }
`;

const ModalInfo = styled.div`
  flex: 1;
  padding: 20px;
  
  @media (min-width: 768px) {
    max-width: 50%;
  }
`;

const ModalTeam = styled.div`
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 5px;
`;

const ModalName = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
`;

const ModalDescription = styled.div`
  color: #666;
  font-size: 1rem;
  margin-bottom: 15px;
  line-height: 1.5;
`;

const ModalSigned = styled.div`
  color: #004c93;
  font-weight: 500;
  font-size: 1rem;
  margin-bottom: 15px;
`;

const ModalPrice = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #004c93;
  margin-bottom: 20px;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
`;

const QuantityLabel = styled.div`
  margin-right: 10px;
  color: #333;
`;

const QuantityInput = styled.input`
  width: 60px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 5px;
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 15px;
`;

const CloseModalButton = styled.button`
  flex: 1;
  padding: 12px;
  background-color: transparent;
  color: #004c93;
  border: 1px solid #004c93;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

// Cart Sidebar Styles
const CartSidebar = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 350px;
  height: 100%;
  background-color: white;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transform: translateX(${props => props.show ? '0' : '100%'});
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
`;

const CartHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CartTitle = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
`;

const CloseCartButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
`;

const CartItems = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
`;

const EmptyCart = styled.div`
  text-align: center;
  color: #666;
  padding: 20px 0;
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
`;

const CartItemInfo = styled.div`
  flex: 1;
`;

const CartItemName = styled.div`
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
`;

const CartItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 0.9rem;
  color: #666;
`;

const CartItemPrice = styled.div`
  font-weight: 600;
  color: #004c93;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #dc3545;
  cursor: pointer;
  font-size: 0.9rem;
`;

const CartTotal = styled.div`
  padding: 20px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.2rem;
  font-weight: 600;
`;

const TotalLabel = styled.div`
  color: #333;
`;

const TotalPrice = styled.div`
  color: #004c93;
`;

const CheckoutButton = styled.button`
  margin: 20px;
  padding: 15px;
  background-color: #004c93;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #003670;
  }
`;

const FloatingCartButton = styled.button`
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #004c93;
  color: white;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #003670;
    transform: scale(1.1);
  }
`;

const CartIcon = styled.div`
  font-size: 1.5rem;
`;

const CartBadge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #ffcc00;
  color: #004c93;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 0.8rem;
  font-weight: bold;
`;

export default Shop;