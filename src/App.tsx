import { useState } from "react";
import "./App.css";

type Food = {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
  unit: string;
};

type CartItem = Food & {
  quantity: number;
};

function App() {
  const foods: Food[] = [
    {
      id: 1,
      name: "Kwek-Kwek",
      price: 15,
      category: "Street Food",
      emoji: "🥚",
      unit: "3 pcs",
    },
    {
      id: 2,
      name: "Fish Balls",
      price: 10,
      category: "Street Food",
      emoji: "🍡",
      unit: "5 pcs",
    },
    {
      id: 3,
      name: "Cheese Sticks",
      price: 15,
      category: "Snacks",
      emoji: "🧀",
      unit: "2 pcs",
    },
    {
      id: 4,
      name: "Iced Gulaman",
      price: 10,
      category: "Drinks",
      emoji: "🥤",
      unit: "1 cup",
    },
    {
      id: 5,
      name: "Buko Juice",
      price: 15,
      category: "Drinks",
      emoji: "🥥",
      unit: "1 cup",
    },
    {
      id: 6,
      name: "Lemon Juice",
      price: 15,
      category: "Drinks",
      emoji: "🍋",
      unit: "1 cup",
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [quantities, setQuantities] = useState<{
    [key: number]: number;
  }>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const categories = [
    "All",
    "Street Food",
    "Snacks",
    "Drinks",
  ];

  // Search and category filter
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  // Change food quantity
  const changeQuantity = (id: number, amount: number) => {
    setQuantities((previous) => ({
      ...previous,
      [id]: Math.max(1, (previous[id] || 1) + amount),
    }));
  };

  // Add food to cart
  const addToCart = (food: Food) => {
    if (orderSubmitted) return;

    const quantity = quantities[food.id] || 1;

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [...previous, { ...food, quantity }];
    });

    setQuantities((previous) => ({
      ...previous,
      [food.id]: 1,
    }));
  };

  // Remove an item
  const removeFromCart = (id: number) => {
    setCart((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  // Calculate total items and price
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Submit order
  const submitOrder = () => {
    if (cart.length > 0) {
      setOrderSubmitted(true);
    }
  };

  // Start a new order
  const newOrder = () => {
    setCart([]);
    setOrderSubmitted(false);
    setQuantities({});
    setSearch("");
    setCategory("All");
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1>🌿 Campus Food Hub</h1>
        <p>Good Food. Good Mood.</p>
      </header>

      <main>
        <section className="menu">
          <h2>Campus Food Menu</h2>
          <p className="subtitle">
            Affordable food and drinks for every student!
          </p>

          {/* SEARCH BAR */}
          <div className="search-bar">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search food or drinks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* CATEGORIES */}
          <h3 className="category-title">Categories</h3>

          <div className="categories">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? "selected" : ""
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* FOOD LIST */}
          <h3 className="food-title">
            Available Foods & Drinks
          </h3>

          <div className="food-list">
            {filteredFoods.length > 0 ? (
              filteredFoods.map((food) => (
                <div className="food-item" key={food.id}>
                  <div className="food-info">
                    <span className="food-emoji">
                      {food.emoji}
                    </span>

                    <div>
                      <h3>{food.name}</h3>
                      <p>
                        {food.category} • {food.unit}
                      </p>
                      <strong>
                        ₱{food.price.toFixed(2)}
                      </strong>
                    </div>
                  </div>

                  {/* QUANTITY AND ADD BUTTON */}
                  <div className="order-controls">
                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          changeQuantity(food.id, -1)
                        }
                        disabled={
                          orderSubmitted ||
                          (quantities[food.id] || 1) <= 1
                        }
                      >
                        −
                      </button>

                      <span>
                        {quantities[food.id] || 1}
                      </span>

                      <button
                        onClick={() =>
                          changeQuantity(food.id, 1)
                        }
                        disabled={orderSubmitted}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="add-button"
                      onClick={() => addToCart(food)}
                      disabled={orderSubmitted}
                    >
                      <span className="cart-icon">🛒</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">
                No food or drinks found.
              </p>
            )}
          </div>

          {/* SHOPPING CART */}
          <div className="cart">
            <h3>🛒 Your Order ({totalItems} items)</h3>

            {cart.length === 0 ? (
              <p className="empty-cart">
                No items added yet.
              </p>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>
                    {item.emoji} {item.name} × {item.quantity}
                  </span>

                  <strong>
                    ₱{(
                      item.price * item.quantity
                    ).toFixed(2)}
                  </strong>

                  {!orderSubmitted && (
                    <button
                      className="remove-button"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))
            )}

            {/* TOTAL */}
            <div className="total">
              <span>Total Price:</span>
              <strong>₱{totalPrice.toFixed(2)}</strong>
            </div>

            {/* SUBMIT BUTTON */}
            {!orderSubmitted ? (
              <button
                className="submit-button"
                onClick={submitOrder}
                disabled={cart.length === 0}
              >
                <span>✓</span> Submit Order
              </button>
            ) : (
              <div className="success-message">
                <h3>✅ Order Submitted Successfully!</h3>
                <p>
                  Thank you for ordering at Campus Food Hub!
                </p>
                <p>
                  Your total is{" "}
                  <strong>₱{totalPrice.toFixed(2)}</strong>.
                </p>

                <button
                  className="new-order-button"
                  onClick={newOrder}
                >
                  + Place New Order
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Campus Food Menu</p>
      </footer>
    </div>
  );
}

export default App;