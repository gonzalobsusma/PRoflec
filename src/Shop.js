import { useMemo, useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Intel Core i9-13900K Processor",
    price: 589,
    description: "24-core ultra-fast CPU for gaming and content creation.",
    category: "CPU",
    image:
      "https://easypc.com.ph/cdn/shop/files/Intel_Core_i9-13900K-a_2048x.jpg?v=1696487734",
  },
  {
    id: 2,
    name: "AMD Ryzen 9 7950X3D",
    price: 549,
    description: "16-core processor with 3D V-Cache for extreme gaming.",
    category: "CPU",
    image:
"https://ecommerce.datablitz.com.ph/cdn/shop/files/fgnfghmhm.jpg?v=1769674490"  },
  {
    id: 3,
    name: "NVIDIA RTX 4090 Graphics Card",
    price: 1999,
    description: "Ultimate gaming GPU with 24GB VRAM and full ray tracing.",
    category: "GPU",
    image:
      "https://bermorzone.com.ph/wp-content/uploads/2023/11/MSI-GeForce-RTX-4090-GAMING-X-SLIM-24G.webp",
  },
  {
    id: 4,
    name: "NVIDIA RTX 4080 Graphics Card",
    price: 1199,
    description: "High-end gaming GPU for 4K and ray tracing at high FPS.",
    category: "GPU",
    image:
      "https://assets.exxactcorp.com/webp/productimages/large/EXX-IMG-6160921.webp?v=5.22.0",
  },
  {
    id: 5,
    name: "NVIDIA RTX 4070 Graphics Card",
    price: 599,
    description: "Excellent 1440p and 4K gaming performance with ray tracing.",
    category: "GPU",
    image:
      "https://bermorzone.com.ph/wp-content/uploads/2024/01/MSI-GeForce-RTX-4070-SUPER-12G-GAMING-X-SLIM-btz-ph-1.webp",
  },
  {
    id: 6,
    name: "ASUS ROG STRIX Z790-E Motherboard",
    price: 349,
    description: "Premium Intel LGA1700 socket with PCIe 5.0 support.",
    category: "Motherboard",
    image:
      "https://images-na.ssl-images-amazon.com/images/I/51tGh9eZ7jL._SL500_._AC_SL500_.jpg",
  },
  {
    id: 7,
    name: "MSI MPG B850 Gaming Edge Motherboard",
    price: 299,
    description: "AMD AM5 socket motherboard with WiFi 6E and PCIe 5.0.",
    category: "Motherboard",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/sretbnsry.jpg?v=1769932747",
  },
  {
    id: 8,
    name: "64GB DDR5 Memory Kit (2x32GB)",
    price: 299,
    description: "Ultra-fast DDR5 memory for gaming and productivity.",
    category: "Memory",
    image:
      "https://multimedia.bbycastatic.ca/multimedia/products/500x500/173/17327/17327679.jpg",
  },
  {
    id: 9,
    name: "32GB DDR5 Memory Kit (2x16GB)",
    price: 149,
    description: "Fast DDR5 RAM for gaming and content creation.",
    category: "Memory",
    image:
      "https://bermorzone.com.ph/wp-content/uploads/2022/09/teamgroup-tforce-delta-ddr5.webp",
  },
  {
    id: 10,
    name: "16GB DDR5 Memory Kit",
    price: 79,
    description: "Reliable DDR5 memory for everyday computing.",
    category: "Memory",
    image:
      "https://i5.walmartimages.com/seo/Kingston-FURY-Beast-16GB-2-x-8GB-DDR5-SDRAM-Memory-Kit-KF552C40BBK216_f18dfe88-1657-4dc2-8835-33f18a9f97b6.6592f85809ebac53f2d2aaa02f34c74c.jpeg",
  },
  {
    id: 11,
    name: "Samsung 990 Pro NVMe SSD 4TB",
    price: 399,
    description: "Ultra-fast PCIe 4.0 NVMe with blazing speeds.",
    category: "Storage",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/f4s56gsa4g_800x.jpg?v=1760520700",
  },
  {
    id: 12,
    name: "WD Black SN850X NVMe SSD 2TB",
    price: 189,
    description: "High-performance PCIe 4.0 SSD for gaming.",
    category: "Storage",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/products/wd-black-sn850x-nvme-ssd-front.png.wdthumb.1280.1280_800x.jpg?v=1707897519",
  },
  {
    id: 13,
    name: "NZXT Kraken Z73 AIO Cooler",
    price: 299,
    description: "360mm all-in-one liquid cooler with LCD display.",
    category: "Cooling",
    image:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEBUSERQWFhUXGBUXFhcXEhIXFhcWGBcZGxUVGBYYHCogGBomGxgVITUhJSorMC4uGB8zODMsNygtLisBCgoKDg0OGxAQGy0mICMtLTU2LTUtLy01Kys1Ly0tLTEvLS0uLTUtKy0tLy03LTItKy0tNy0tLy8rLS8tKy4tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAwEAAwEAAAAAAAAAAAAABQYHBAECAwj/xABGEAABAwIEAgcDBwkGBwAAAAABAAIDBBEFEiExQVEGBxNhcYGRIjKxFCNCUqHR8DNicnOCs8HC4SRDkqKy8RUWY4PD0uL/xAAZAQEAAwEBAAAAAAAAAAAAAAAAAQMEAgX/xAArEQEAAgIBAwIFBAMBAAAAAAAAAQIDESESMUEEEyJRYZHBMkKB8HGh4RT/2gAMAwEAAhEDEQA/ANxREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERARFxYri0NMzPO/KOGhJPkBdB2oqLifWjSRE5Y5ZB7OUtEYzXNrgPcHWBuL24HxVGxjroq+2eaaGBsLTlAlzukcf2HAC9joL25oNzRYZS9eNVa8lJC4fmzSM+LXKawnrmdObMw6WQ8ewl7a3j82LeaaRuGsoqpR9MZX+9hta3xFL/NMD9ikv+YGgXfBUN/7Oc+kRcUmNI66/NMoq1N07w9htLOYTtaaGeG/h2jBdddN0tw+T3KynN9vn47+hKbdJpFzQ4jC/wByWN3hI0/ArpQEREBEuiAiIgIiICIiAiIgIiICIiAiIgLJevA7fqf/ADM+4LWlknXlsP1J/etQY+w6w+f7x65YoO0mIALjms1o3c4us1o8192O1h/H945XfqW6PiorJKmQfNwkkX2Lzf4Nv/iHJWYtdW5V5d9PC39EurGmihE+IBr3WzZXEdkwWvsdDbmfsXH0m6zWU7DFhkLA0aCRzbM/YjFiR3mw5AjVQXWp05dVSy0cDiIYh7RafykjXDMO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",
  },
  {
    id: 14,
    name: "Corsair H150i Elite Capellix AIO",
    price: 249,
    description: "360mm liquid cooler with RGB lighting.",
    category: "Cooling",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/products/base-elite-capellix-xt-cooler-wht-config-Gallery-H150i-ELITE-CAPELLIX-XT-WHITE-01_800x.jpg?v=1676921879",
  },
  {
    id: 15,
    name: "Noctua NH-D15 Air Cooler",
    price: 99,
    description: "Quiet and efficient dual-tower CPU cooler.",
    category: "Cooling",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/dfbbdfdfb_800x.jpg?v=1708320174",
  },
  {
    id: 16,
    name: "Corsair RM1000x 1000W Power Supply",
    price: 199,
    description: "80+ Gold certified fully modular PSU.",
    category: "Power",
    image:
      "https://gameone.ph/media/catalog/product/mpiowebpcache/d378a0f20f83637cdb1392af8dc032a2/c/o/corsair-rm1000x-1000w-cybenetics-golg-power-supply-cp-9020271-na-cover8.webp",
  },
  {
    id: 17,
    name: "EVGA SuperNOVA 850W Gold PSU",
    price: 129,
    description: "Reliable 80+ Gold power supply for high-end builds.",
    category: "Power",
    image:
      "https://www.techpowerup.com/img/5AiNXAxYDwj2La3m.jpg",
  },
  {
    id: 18,
    name: "Lian Li O11 Dynamic EVO Case",
    price: 189,
    description: "Dual-chamber ATX case with tempered glass and great airflow.",
    category: "Case",
    image:
      "https://ecommerce.datablitz.com.ph/cdn/shop/files/dbffdbfd.jpg?v=1759736336",
  },
  {
    id: 19,
    name: "Corsair Crystal 460X RGB Case",
    price: 149,
    description: "Compact ATX case with tempered glass and RGB lighting.",
    category: "Case",
    image:
      "https://cdn.multitronic.fi/images/prod/8/1/CC-9011101-WW-18.jpg",
  },
  {
    id: 20,
    name: "NZXT H710i Smart Case",
    price: 169,
    description: "Modern ATX case with smart device integration.",
    category: "Case",
    image:
      "https://bermorzone.com.ph/wp-content/uploads/2022/06/61WMTS6RaL._AC_SL1000_-600x623.jpg",
  },
  {
    id: 21,
    name: "Corsair ML120 RGB Fans (3 Pack)",
    price: 99,
    description: "Premium 120mm RGB fans for silent cooling.",
    category: "Fans",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykAJFeUoLUDg_5ifeqdX0_YRsdjCNCtNVDQ&s",
  },
  {
    id: 22,
    name: "Noctua NF-A12x25 Fans (3 Pack)",
    price: 79,
    description: "Ultra-quiet 120mm premium cooling fans.",
    category: "Fans",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-TADWBhGFWfw_GMD_2bYonidnsg99_s7cw&s",
  },
  {
    id: 23,
    name: "LG 27GP850 Gaming Monitor 1440p 165Hz",
    price: 349,
    description: "High-refresh gaming monitor with Nano IPS panel.",
    category: "Monitors",
    image:
      "https://www.lg.com/content/dam/channel/wcms/ca_en/images/desktop-monitors/27gp850-b_aus_enci_ca_en_c/gallery/DZ_04.jpg",
  },
  {
    id: 24,
    name: "ASUS VP28UQG 4K Gaming Monitor",
    price: 499,
    description: "28-inch 4K UHD display with FreeSync Premium.",
    category: "Monitors",
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 25,
    name: "Corsair K95 Platinum Mechanical Keyboard",
    price: 229,
    description: "Premium RGB mechanical keyboard with macro keys.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
  {
    id: 26,
    name: "Logitech MX Master 3S Mouse",
    price: 99,
    description: "Advanced wireless mouse for productivity and gaming.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=420&h=240&fit=crop",
  },
  {
    id: 27,
    name: "SteelSeries QcK XXL Mousepad",
    price: 29,
    description: "Extra-large gaming mousepad for precision.",
    category: "Peripherals",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 28,
    name: "HyperX Cloud Stinger 2 Headset",
    price: 79,
    description: "Comfortable gaming headset with surround sound.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop",
  },
  {
    id: 29,
    name: "Corsair Virtuoso RGB Wireless Headset",
    price: 149,
    description: "Premium wireless gaming headset with premium audio.",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=420&h=240&fit=crop&q=80",
  },
  {
    id: 30,
    name: "Ultimate Gaming PC Bundle",
    price: 3499,
    description: "Complete premium gaming setup with all components.",
    category: "Bundles",
    image:
      "https://images.unsplash.com/photo-1587829191301-399ff619dd2c?w=420&h=240&fit=crop",
  },
];

function Shop() {
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const getProductById = (productId) =>
    products.find((product) => product.id === productId);

  const increaseQuantity = (productId) => {
    const product = getProductById(productId);
    if (product) {
      setCart((prevCart) => [...prevCart, product]);
    }
  };

  const decreaseQuantity = (productId) => {
    setCart((prevCart) => {
      const removeIndex = prevCart.findIndex((item) => item.id === productId);
      if (removeIndex === -1) return prevCart;
      const nextCart = [...prevCart];
      nextCart.splice(removeIndex, 1);
      return nextCart;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const groupedCart = useMemo(() => {
    return cart.reduce((acc, item) => {
      const existing = acc[item.id];
      if (existing) {
        existing.quantity += 1;
      } else {
        acc[item.id] = { product: item, quantity: 1 };
      }
      return acc;
    }, {});
  }, [cart]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const cartCount = cart.length;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
      errors.email = "Valid email is required";
    if (
      !formData.phone.trim() ||
      !/^[0-9\-\+\s\(\)]{10,}$/.test(formData.phone)
    )
      errors.phone = "Valid phone number is required";
    if (!formData.address.trim()) errors.address = "Address is required";
    if (!formData.city.trim()) errors.city = "City is required";
    if (!formData.zipCode.trim()) errors.zipCode = "Zip code is required";
    return errors;
  };

  const handleCheckout = () => {
    if (!cartCount) {
      window.alert("Your cart is empty. Add a product first.");
      return;
    }
    setShowCheckout(true);
  };

  const handleOrderSubmit = () => {
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    window.alert(
      `Order confirmed!\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nAddress: ${formData.address}, ${formData.city} ${formData.zipCode}\n\nItems: ${cartCount}\nTotal: $${cartTotal}\n\nThank you for your order!`,
    );
    setCart([]);
    setShowCheckout(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      zipCode: "",
    });
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    setFormErrors({});
  };

  return (
    <>
      <section id="shop" className="shop-section">
        <div className="shop-header">
          <div>
            <p className="section-tag">HOT DEALS</p>
            <h2 className="section-title">Shop premium PC hardware</h2>
            <p className="shop-description">
              Explore the latest components, curated bundles, and hot offers for
              your next build.
            </p>
          </div>
          <div className="shop-actions">
            <button className="btn primary">View All Deals</button>
            <button className="btn secondary">Build Your PC</button>
          </div>
        </div>

        <div className="category-row">
          <div className="category-pill">
            <span>CPUs</span>
          </div>
          <div className="category-pill">
            <span>GPUs</span>
          </div>
          <div className="category-pill">
            <span>Storage</span>
          </div>
          <div className="category-pill">
            <span>Cooling</span>
          </div>
          <div className="category-pill">
            <span>Cases</span>
          </div>
          <div className="category-pill">
            <span>Peripherals</span>
          </div>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card shop-card">
              <div className="product-media">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
                <span className="product-tag">Featured</span>
              </div>
              <div className="product-body">
                <div className="product-meta">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="product-footer">
                  <p className="product-price">${product.price}</p>
                  <button
                    className="btn primary"
                    onClick={() => addToCart(product)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="cart" className="categories cart-section">
        <p className="section-tag">YOUR CART</p>
        <h2 className="section-title">Products in your cart</h2>
        {cartCount ? (
          <>
            <div className="cart-list">
              {Object.values(groupedCart).map(({ product, quantity }) => (
                <div key={product.id} className="cart-item">
                  <div>
                    <h3>{product.name}</h3>
                    <p>Quantity: {quantity}</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(product.id)}
                      >
                        -
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(product.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="cart-remove"
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </button>
                    <p className="product-price">${product.price * quantity}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <p>
                Total: <strong>${cartTotal}</strong>
              </p>
              <button className="btn secondary" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </>
        ) : (
          <p className="cart-empty">
            Your cart is empty. Add products to see them here.
          </p>
        )}
        <div className="order-summary">
          <p>
            Cart items: <strong>{cartCount}</strong>
          </p>
          <button className="btn secondary" onClick={handleCheckout}>
            Order Now
          </button>
        </div>
      </section>

      {showCheckout && (
        <div className="checkout-overlay" onClick={handleCloseCheckout}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="checkout-header">
              <h2>Verify Your Order</h2>
              <button className="checkout-close" onClick={handleCloseCheckout}>
                ×
              </button>
            </div>

            <div className="checkout-content">
              <div className="checkout-summary">
                <p className="checkout-label">Order Summary</p>
                {Object.values(groupedCart).map(({ product, quantity }) => (
                  <div key={product.id} className="checkout-item">
                    <span>
                      {product.name} × {quantity}
                    </span>
                    <span>${product.price * quantity}</span>
                  </div>
                ))}
                <div className="checkout-total">
                  <span>Total:</span>
                  <span>${cartTotal}</span>
                </div>
              </div>

              <form className="checkout-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                  />
                  {formErrors.fullName && (
                    <span className="error">{formErrors.fullName}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <span className="error">{formErrors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+63 912 3456 789"
                  />
                  {formErrors.phone && (
                    <span className="error">{formErrors.phone}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Main Street"
                  />
                  {formErrors.address && (
                    <span className="error">{formErrors.address}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="New York"
                    />
                    {formErrors.city && (
                      <span className="error">{formErrors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Zip Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                    />
                    {formErrors.zipCode && (
                      <span className="error">{formErrors.zipCode}</span>
                    )}
                  </div>
                </div>
              </form>
            </div>

            <div className="checkout-actions">
              <button className="btn secondary" onClick={handleCloseCheckout}>
                Cancel
              </button>
              <button className="btn primary" onClick={handleOrderSubmit}>
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Shop;                                                                                        