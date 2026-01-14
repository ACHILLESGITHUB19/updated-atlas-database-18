let currentOrder = [];
let orderType = null;
let currentCategory = 'all';
let selectedPaymentMethod = null;
let orderCounter = 1;
let currentAmountPaid = 0;
let todaysSales = 0;
let totalSales = 0;
let totalTransactions = 0;

// ===========================
// PRODUCT CATALOG
// ===========================
const productCatalog = [
  { name: 'Korean Spicy Bulgogi (Pork)', price: 158, category: 'Rice', image: 'korean_spicy_bulgogi.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Korean Salt and Pepper (Pork)', price: 158, category: 'Rice', image: 'korean_salt_pepper_pork.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Crispy Pork Lechon Kawali', price: 158, category: 'Rice', image: 'lechon_kawali.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Cream Dory Fish Fillet', price: 138, category: 'Rice', image: 'cream_dory.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Buttered Honey Chicken', price: 128, category: 'Rice', image: 'buttered_honey_chicken.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Buttered Spicy Chicken', price: 128, category: 'Rice', image: 'buttered_spicy_chicken.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Chicken Adobo', price: 128, category: 'Rice', image: 'chicken_adobo.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Pork Shanghai', price: 128, category: 'Rice', image: 'pork_shanghai.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Sizzling Pork Sisig', price: 168, category: 'Sizzling', image: 'pork_sisig.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Sizzling Liempo', price: 168, category: 'Sizzling', image: 'liempo.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Sizzling Porkchop', price: 148, category: 'Sizzling', image: 'porkchop.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Sizzling Fried Chicken', price: 148, category: 'Sizzling', image: 'fried_chicken.png', stock: 100, unit: 'pcs', vatable: true },
  { name: 'Pancit Bihon (S)', price: 300, category: 'Party', image: 'pancit_bihon_small.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Pancit Bihon (M)', price: 500, category: 'Party', image: 'pancit_bihon_medium.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Pancit Bihon (L)', price: 700, category: 'Party', image: 'pancit_bihon_large.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Pancit Canton (S)', price: 300, category: 'Party', image: 'pancit_canton_small.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Pancit Canton (M)', price: 500, category: 'Party', image: 'pancit_canton_medium.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Pancit Canton (L)', price: 700, category: 'Party', image: 'pancit_canton_large.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Spaghetti (S)', price: 400, category: 'Party', image: 'spaghetti_small.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Spaghetti (M)', price: 700, category: 'Party', image: 'spaghetti_medium.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Spaghetti (L)', price: 1000, category: 'Party', image: 'spaghetti_large.png', stock: 100, unit: 'trays', vatable: true },
  { name: 'Cucumber Lemonade (Glass)', price: 38, category: 'Drink', image: 'cucumber_lemonade.png', stock: 100, unit: 'glasses', vatable: true },
  { name: 'Cucumber Lemonade (Pitcher)', price: 108, category: 'Drink', image: 'cucumber_lemonade_pitcher.png', stock: 100, unit: 'pitchers', vatable: true },
  { name: 'Blue Lemonade (Glass)', price: 38, category: 'Drink', image: 'blue_lemonade.png', stock: 100, unit: 'glasses', vatable: true },
  { name: 'Blue Lemonade (Pitcher)', price: 108, category: 'Drink', image: 'blue_lemonade_pitcher.png', stock: 100, unit: 'pitchers', vatable: true },
  { name: 'Red Tea (Glass)', price: 38, category: 'Drink', image: 'red_tea.png', stock: 100, unit: 'glasses', vatable: true },
  { name: 'Soda (Mismo)', price: 28, category: 'Drink', image: 'soda_mismo.png', stock: 100, unit: 'bottles', vatable: true },
  { name: 'Soda 1.5L', price: 118, category: 'Drink', image: 'soda_1.5liter.png', stock: 100, unit: 'bottles', vatable: true },
  { name: 'Cafe Americano Tall', price: 88, category: 'Cafe', image: 'cafe_americano_tall.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cafe Americano Grande', price: 108, category: 'Cafe', image: 'cafe_americano_grande.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cafe Latte Tall', price: 108, category: 'Cafe', image: 'cafe_latte_tall.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cafe Latte Grande', price: 128, category: 'Cafe', image: 'cafe_latte_grande.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Caramel Macchiato Tall', price: 108, category: 'Cafe', image: 'caramel_macchiato_tall.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Caramel Macchiato Grande', price: 128, category: 'Cafe', image: 'caramel_macchiato_grande.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Milk Tea Regular HC', price: 68, category: 'Milk', image: 'Milktea_regular.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Milk Tea Regular MC', price: 88, category: 'Milk', image: 'Milktea_regular_MC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Matcha Green Tea HC', price: 78, category: 'Milk', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Matcha Green Tea MC', price: 88, category: 'Milk', image: 'Matcha_greentea_MC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Matcha Green Tea HC', price: 108, category: 'Frappe', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Matcha Green Tea MC', price: 138, category: 'Frappe', image: 'Matcha_greentea_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cookies & Cream HC', price: 98, category: 'Frappe', image: 'Cookies_&Cream_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cookies & Cream MC', price: 128, category: 'Frappe', image: 'Cookies_&Cream_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Strawberry & Cream HC', price: 180, category: 'Frappe', image: 'Strawberr_Cream_frappe_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Mango cheese cake HC', price: 180, category: 'Frappe', image: 'Mango_cheesecake_HC.png', stock: 100, unit: 'cups', vatable: true },
  { name: 'Cheesy Nachos', price: 88, category: 'Snack & Appetizer', image: 'cheesy_nachos.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Nachos Supreme', price: 108, category: 'Snack & Appetizer', image: 'nachos_supreme.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'French fries', price: 58, category: 'Snack & Appetizer', image: 'french_fries.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Clubhouse Sandwich', price: 118, category: 'Snack & Appetizer', image: 'club_house_sandwich.png', stock: 100, unit: 'sandwiches', vatable: true },
  { name: 'Fish and Fries', price: 128, category: 'Snack & Appetizer', image: 'fish_fries.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Cheesy Dynamite Lumpia', price: 88, category: 'Snack & Appetizer', image: 'Cheesy_dynamite.png', stock: 100, unit: 'pieces', vatable: true },
  { name: 'Lumpiang Shanghai', price: 88, category: 'Snack & Appetizer', image: 'lumpiang_shanghai.png', stock: 100, unit: 'pieces', vatable: true },
  { name: 'Fried Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'fried_chicken_Meal.png', stock: 100, unit: 'meals', vatable: true },
  { name: 'Buttered Honey Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'buttered_honey_chicken.png', stock: 100, unit: 'meals', vatable: true },
  { name: 'Buttered Spicy Chicken', price: 78, category: 'Budget Meals Served with Rice', image: 'buttered_spicy_chicken.png', stock: 100, unit: 'meals', vatable: true },
  { name: 'Tinapa Rice', price: 108, category: 'Budget Meals Served with Rice', image: 'Tinapa_fried_rice.png', stock: 100, unit: 'meals', vatable: true },
  { name: 'Tuyo Pesto', price: 108, category: 'Budget Meals Served with Rice', image: 'Tuyo_pesto.png', stock: 100, unit: 'meals', vatable: true },
  { name: 'Fried Rice', price: 128, category: 'Budget Meals Served with Rice', image: 'fried_rice.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Plain Rice', price: 18, category: 'Budget Meals Served with Rice', image: 'plain_rice.png', stock: 100, unit: 'bowls', vatable: true },
  { name: 'Sinigang (PORK)', price: 188, category: 'Specialties', image: 'sinigang_pork.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Sinigang (Shrimp)', price: 178, category: 'Specialties', image: 'sinigang_shrimp.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Paknet (Pakbet w/ Bagnet)', price: 188, category: 'Specialties', image: 'paknet.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Buttered Shrimp', price: 108, category: 'Specialties', image: 'buttered_shrimp.png', stock: 100, unit: 'servings', vatable: true },
  { name: 'Special Bulalo (good for 2-3 Persons)', price: 128, category: 'Specialties', image: 'Special_Bulalo.png', stock: 100, unit: 'pots', vatable: true },
  { name: 'Special Bulalo Buy 1 Take 1 (good for 6-8 Persons)', price: 180, category: 'Specialties', image: 'Special_Bulalo_buy1_take1.png', stock: 100, unit: 'pots', vatable: false }
];

// ===========================
// CORE FUNCTIONS
// ===========================

function searchFood(searchTerm) {
  const container = document.getElementById('menuContainer');
  if (!container) return;
  
  if (!searchTerm.trim()) {
    renderMenu();
    return;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  const filteredProducts = productCatalog.filter(product => {
    if (currentCategory !== 'all' && product.category !== currentCategory) return false;
    if (product.name.toLowerCase().includes(term)) return true;
    if (product.category.toLowerCase().includes(term)) return true;
    return false;
  });
  
  container.innerHTML = '';
  
  if (filteredProducts.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">
        <i class="fas fa-search" style="font-size: 48px; color: #ccc; margin-bottom: 16px;"></i>
        <h3 style="color: #495057; margin: 16px 0 8px;">No products found</h3>
        <p style="color: #868e96;">Try searching with different keywords</p>
      </div>
    `;
    return;
  }
  
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'compact-product-card';
    
    const isOutOfStock = product.stock <= 0;
    
    if (isOutOfStock) {
      card.classList.add('out-of-stock');
      card.style.opacity = '0.6';
      card.style.cursor = 'not-allowed';
    } else {
      card.onclick = () => addItemToOrder(product.name, product.price, product.stock);
    }

    let stockStatus = '';
    let stockClass = '';
    
    if (product.stock <= 0) {
      stockStatus = 'Out of Stock';
      stockClass = 'out-stock';
    } else if (product.stock <= 10) {
      stockStatus = `${product.stock} ${product.unit} left`;
      stockClass = 'low-stock';
    } else if (product.stock <= 30) {
      stockStatus = `${product.stock} ${product.unit}`;
      stockClass = 'medium-stock';
    } else {
      stockStatus = `${product.stock} ${product.unit} available`;
      stockClass = 'high-stock';
    }

    card.innerHTML = `
      <img src="/images/${product.image}" onerror="this.src='/images/default_food.jpg'" />
      <div class="compact-product-name">${product.name}</div>
      <div class="compact-product-category" style="font-size: 11px; color: #6c757d; margin-top: 2px; font-style: italic;">${product.category}</div>
      <div class="compact-product-price">₱${product.price}</div>
      <div class="compact-product-stock ${stockClass}">
        ${stockStatus}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderMenu() {
  const container = document.getElementById('menuContainer');
  if (!container) return;
  container.innerHTML = '';

  const items = currentCategory === 'all'
    ? productCatalog
    : productCatalog.filter(p => p.category === currentCategory);

  if (items.length === 0) {
    container.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">
        <i class="fas fa-utensils" style="font-size: 48px; color: #ccc; margin-bottom: 16px;"></i>
        <h3 style="color: #495057; margin: 16px 0 8px;">No products in this category</h3>
        <p style="color: #868e96;">Try selecting a different category</p>
      </div>
    `;
    return;
  }

  items.forEach(product => {
    const card = document.createElement('div');
    card.className = 'compact-product-card';
    
    const isOutOfStock = product.stock <= 0;
    
    if (isOutOfStock) {
      card.classList.add('out-of-stock');
      card.style.opacity = '0.6';
      card.style.cursor = 'not-allowed';
    } else {
      card.onclick = () => addItemToOrder(product.name, product.price, product.stock);
    }

    let stockStatus = '';
    let stockClass = '';
    
    if (product.stock <= 0) {
      stockStatus = 'Out of Stock';
      stockClass = 'out-stock';
    } else if (product.stock <= 10) {
      stockStatus = `${product.stock} ${product.unit} left`;
      stockClass = 'low-stock';
    } else if (product.stock <= 30) {
      stockStatus = `${product.stock} ${product.unit}`;
      stockClass = 'medium-stock';
    } else {
      stockStatus = `${product.stock} ${product.unit} available`;
      stockClass = 'high-stock';
    }

    card.innerHTML = `
      <img src="/images/${product.image}" onerror="this.src='/images/default_food.jpg'" />
      <div class="compact-product-name">${product.name}</div>
      <div class="compact-product-category" style="font-size: 11px; color: #6c757d; margin-top: 2px; font-style: italic;">${product.category}</div>
      <div class="compact-product-price">₱${product.price}</div>
      <div class="compact-product-stock ${stockClass}">
        ${stockStatus}
      </div>
    `;
    container.appendChild(card);
  });
}

function addItemToOrder(name, price, stock) {
  const product = productCatalog.find(p => p.name === name);
  
  if (!product) {
    alert('Product not found in catalog');
    return;
  }
  
  if (product.stock <= 0) {
    alert(`Sorry, ${name} is out of stock!`);
    return;
  }
  
  const existingItem = currentOrder.find(i => i.name === name);
  
  const currentQuantity = existingItem ? existingItem.quantity : 0;
  if (currentQuantity >= product.stock) {
    alert(`Only ${product.stock} ${product.unit} of ${name} available in stock!`);
    return;
  }
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    currentOrder.push({ name, price, quantity: 1, stock: product.stock, unit: product.unit, vatable: product.vatable });
  }
  
  renderOrder();
  updateInputPaymentField();
}

function removeItemFromOrder(index) {
  if (currentOrder[index].quantity > 1) {
    currentOrder[index].quantity--;
  } else {
    currentOrder.splice(index, 1);
  }
  renderOrder();
  updateInputPaymentField();
}

function renderOrder() {
  const list = document.getElementById('productlist');
  const subtotalEl = document.getElementById('subtotal');
  const taxEl = document.getElementById('tax');
  const totalEl = document.getElementById('totals');

  if (!list) {
    console.error('productlist element not found!');
    return;
  }

  list.innerHTML = '';
  let subtotal = 0;
  let vatableAmount = 0;
  let vatExemptAmount = 0;

  currentOrder.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    
    if (item.vatable) {
      vatableAmount += itemTotal;
    } else {
      vatExemptAmount += itemTotal;
    }

    const product = productCatalog.find(p => p.name === item.name);
    const remainingStock = product ? product.stock - item.quantity : 0;
    
    list.innerHTML += `
      <li>
        <div class="order-item-info">
          <span class="order-item-name">${item.name}</span>
          <span class="order-item-stock">Stock: ${remainingStock} ${item.unit || 'left'}</span>
        </div>
        <div class="order-item-controls">
          <span class="order-item-quantity">x${item.quantity}</span>
          <span class="order-item-price">₱${itemTotal.toFixed(2)}</span>
          <button onclick="removeItemFromOrder(${index})" class="remove-item-btn">✕</button>
        </div>
      </li>`;
  });

  // Calculate VAT at 12%
  const vatAmount = vatableAmount * 0.12;
  const total = subtotal + vatAmount;

  try {
    if (subtotalEl) {
      subtotalEl.textContent = `₱${subtotal.toFixed(2)}`;
    }
    
    if (taxEl) {
      taxEl.textContent = `₱${vatAmount.toFixed(2)}`;
    }
    
    if (totalEl) {
      totalEl.textContent = `${total.toFixed(2)}`;
    }
  } catch (error) {
    console.error('Error updating totals:', error);
  }
}

function updateStockAfterPayment() {
  currentOrder.forEach(orderItem => {
    const productIndex = productCatalog.findIndex(p => p.name === orderItem.name);
    if (productIndex !== -1) {
      productCatalog[productIndex].stock -= orderItem.quantity;
      if (productCatalog[productIndex].stock < 0) {
        productCatalog[productIndex].stock = 0;
      }
    }
  });
}

// ===========================
// ORDER TYPE FUNCTIONS
// ===========================

function setDineIn() {
  orderType = "Dine In";
  
  // Try multiple possible element IDs
  const display = document.getElementById("orderTypeDisplay") || 
                  document.getElementById("orderType") ||
                  document.querySelector(".order-type-display");
  
  if (display) {
    display.textContent = orderType;
  }
  
  // Update button styles
  const dineInBtn = document.querySelector('.dineinandtakeout-btn:nth-child(1)');
  const takeoutBtn = document.querySelector('.dineinandtakeout-btn:nth-child(2)');
  
  if (dineInBtn) dineInBtn.classList.add('active');
  if (takeoutBtn) takeoutBtn.classList.remove('active');
  
  // Update table input
  const tableInput = document.getElementById('tableNumber');
  if (tableInput) {
    tableInput.placeholder = "Enter table #";
    tableInput.value = '';
    tableInput.disabled = false;
  }
}

function setTakeout() {
  orderType = "Take Out";
  
  // Try multiple possible element IDs
  const display = document.getElementById("orderTypeDisplay") || 
                  document.getElementById("orderType") ||
                  document.querySelector(".order-type-display");
  
  if (display) {
    display.textContent = orderType;
  }
  
  const dineInBtn = document.querySelector('.dineinandtakeout-btn:nth-child(1)');
  const takeoutBtn = document.querySelector('.dineinandtakeout-btn:nth-child(2)');
  
  if (dineInBtn) dineInBtn.classList.remove('active');
  if (takeoutBtn) takeoutBtn.classList.add('active');
  
  // Update table input
  const tableInput = document.getElementById('tableNumber');
  if (tableInput) {
    tableInput.value = 'Takeout';
    tableInput.disabled = true;
  }
}

function resetOrderTypeDisplay() {
  const display = document.getElementById("orderTypeDisplay") || 
                  document.getElementById("orderType") ||
                  document.querySelector(".order-type-display");
  
  if (display) {
    display.textContent = "None";
  }
}

// ===========================
// PAYMENT METHOD FUNCTIONS
// ===========================

function selectPaymentMethod(method) {
  // Set the payment method (convert to lowercase for consistency)
  selectedPaymentMethod = method.toLowerCase();
  
  // Clear all payment method button active states
  const buttons = document.querySelectorAll('.payment-method-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    btn.style.backgroundColor = ''; // Reset background color
    btn.style.color = ''; // Reset text color
  });
  
  // Find and activate the clicked button
  const clickedButton = event ? event.currentTarget : null;
  
  if (clickedButton) {
    clickedButton.classList.add('active');
    clickedButton.style.backgroundColor = '#28a745'; // Green for active
    clickedButton.style.color = 'white';
  } else {
    // Fallback: Find button by onclick attribute
    const buttonsArray = Array.from(buttons);
    const selectedBtn = buttonsArray.find(btn => {
      const onclickAttr = btn.getAttribute('onclick');
      return onclickAttr && onclickAttr.toLowerCase().includes(method.toLowerCase());
    });
    
    if (selectedBtn) {
      selectedBtn.classList.add('active');
      selectedBtn.style.backgroundColor = '#28a745';
      selectedBtn.style.color = 'white';
    }
  }
  
  // Update payment method display
  updatePaymentMethodDisplay();
  
  // Enable/disable input payment field based on payment method
  updateInputPaymentField();
  
  // Also update any other displays that show payment method
  updateAllPaymentDisplays();
  
  // If GCash or PayMaya is selected AND there are items in the order, show QR code
  if ((method.toLowerCase() === 'gcash' || method.toLowerCase() === 'paymaya') && currentOrder.length > 0) {
    // Calculate total to show in QR code modal
    const totalEl = document.getElementById('totals');
    const totalAmount = parseFloat(totalEl?.textContent) || 0;
    
    if (totalAmount > 0) {
      // Show QR code with the current total (preview mode)
      showQRCodeModal(method.toLowerCase(), totalAmount, true);
    } else {
      // Show empty QR code modal
      showQRCodeModal(method.toLowerCase(), 0, true);
    }
  }
}

function updatePaymentMethodDisplay() {
  const displayElement = document.getElementById("paymentMethodDisplay");
  
  if (displayElement) {
    let displayText = "None";
    
    switch(selectedPaymentMethod) {
      case 'gcash':
        displayText = 'GCash';
        break;
      case 'paymaya':
        displayText = 'PayMaya';
        break;
      case 'cash':
        displayText = 'Cash';
        break;
      default:
        if (selectedPaymentMethod) {
          displayText = selectedPaymentMethod.charAt(0).toUpperCase() + selectedPaymentMethod.slice(1);
        }
    }
    
    displayElement.textContent = displayText;
  }
}

function updateAllPaymentDisplays() {
  // Update any other payment displays if needed
  updatePaymentMethodDisplay();
}

function updateInputPaymentField() {
  const inputPayment = document.getElementById('inputPayment');
  const changeSection = document.getElementById('changeSection');
  
  if (!inputPayment) return;
  
  if (selectedPaymentMethod === 'cash' && currentOrder.length > 0) {
    inputPayment.disabled = false;
    inputPayment.placeholder = "Enter cash amount";
    inputPayment.value = '';
    inputPayment.oninput = calculateChange;
    
    // Auto-focus on the input field when cash is selected
    setTimeout(() => {
      inputPayment.focus();
    }, 100);
  } else {
    inputPayment.disabled = true;
    inputPayment.placeholder = "Select cash payment first";
    inputPayment.value = '';
    if (changeSection) changeSection.style.display = 'none';
  }
}

function validateCashPayment(total) {
  const inputPayment = document.getElementById('inputPayment');
  
  if (!inputPayment) {
    return { isValid: false, message: "Payment input field not found!" };
  }
  
  const inputValue = inputPayment.value.trim();
  
  if (!inputValue) {
    return { isValid: false, message: "Please enter the cash amount received!" };
  }
  
  const paid = parseFloat(inputValue);
  
  if (isNaN(paid)) {
    return { isValid: false, message: "Please enter a valid number for cash amount!" };
  }
  
  if (paid < total) {
    return { 
      isValid: false, 
      message: `Insufficient payment!\n\nTotal: ₱${total.toFixed(2)}\nPaid: ₱${paid.toFixed(2)}\nShort: ₱${(total - paid).toFixed(2)}`
    };
  }
  
  return { isValid: true, paid: paid };
}


function calculateChange() {
  const inputPayment = document.getElementById('inputPayment');
  const changeSection = document.getElementById('changeSection');
  const changeAmount = document.getElementById('changeAmount');
  const totalEl = document.getElementById('totals');
  
  if (!inputPayment || !changeSection || !changeAmount || !totalEl) return;
  
  const total = parseFloat(totalEl.textContent.replace('₱', '')) || 0;
  const paid = parseFloat(inputPayment.value) || 0;
  
  if (paid >= total && paid > 0) {
    const change = paid - total;
    changeAmount.textContent = change.toFixed(2);
    changeSection.style.display = 'block';
  } else {
    changeSection.style.display = 'none';
  }
}

// ===========================
// MODAL FUNCTIONS (CLEAN VERSION)
// ===========================

function showModal(title, content, modalClass = '') {
  // Create modal if it doesn't exist
  let modal = document.getElementById('customModal');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'customModal';
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: none;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    `;
    
    document.body.appendChild(modal);
  }
  
  // Add modal content
  modal.className = modalClass;
  modal.innerHTML = `
    <div style="
      background: white;
      border-radius: 8px;
      width: 90%;
      max-width: 400px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      animation: modalFadeIn 0.3s ease;
    ">
      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
        border-bottom: 1px solid #e9ecef;
        background: #f8f9fa;
        border-radius: 8px 8px 0 0;
      ">
        <h3 style="margin: 0; color: #333; font-size: 18px;">${title}</h3>
        <button onclick="closeQRCodeModal()" style="
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          color: #666;
          padding: 0;
          line-height: 1;
        ">&times;</button>
      </div>
      <div style="padding: 20px;">
        ${content}
      </div>
    </div>
  `;
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes modalFadeIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
  
  // Show modal
  modal.style.display = 'flex';
  
  // Close on background click
  modal.onclick = function(e) {
    if (e.target === modal) {
      closeQRCodeModal();
    }
  };
}

function closeQRCodeModal() {
  const modal = document.getElementById('customModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function showQRCodeModal(method, totalAmount, isPreview = false) {
  const methodName = method === 'gcash' ? 'GCash' : 'PayMaya';
  
  // Create clean modal content with QR code (NO payment instructions)
  const modalContent = `
    <div style="text-align: center; padding: 20px;">
      <h3 style="margin-bottom: 20px; color: #333;">${methodName} Payment</h3>
      
      ${totalAmount > 0 ? `
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 25px; border: 2px solid #28a745;">
          <div style="font-size: 16px; font-weight: bold; margin-bottom: 8px; color: #495057;">Total Amount</div>
          <div style="font-size: 32px; color: #28a745; font-weight: bold;">₱${totalAmount.toFixed(2)}</div>
        </div>
      ` : `
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #ffeaa7;">
          <div style="font-size: 14px; color: #856404;">
            <i class="fas fa-exclamation-circle" style="margin-right: 8px;"></i>
            Add items to order to see the total amount
          </div>
        </div>
      `}
      
      <div style="margin-bottom: 20px;">
        <img src="/images/${method.toLowerCase()}_qr.png" 
             onerror="this.src='/images/default_qr.png'" 
             alt="${methodName} QR Code" 
             style="width: 250px; height: 250px; border: 2px solid #ddd; padding: 15px; background: white;">
      </div>
      
      <div style="margin-bottom: 25px; color: #666; font-size: 14px; font-weight: bold;">
        ${methodName} QR Code
      </div>
      
      ${!isPreview ? `
        <div style="display: flex; gap: 15px; justify-content: center;">
          <button onclick="completeQRPayment('${method}', ${totalAmount})" 
                  style="padding: 12px 35px; background: #28a745; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: bold; min-width: 160px;">
            <i class="fas fa-check-circle" style="margin-right: 8px;"></i>
            Payment Done
          </button>
          <button onclick="closeQRCodeModal()" 
                  style="padding: 12px 25px; background: #dc3545; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; min-width: 120px;">
            <i class="fas fa-times-circle" style="margin-right: 8px;"></i>
            Cancel
          </button>
        </div>
      ` : `
        <button onclick="closeQRCodeModal()" 
                style="padding: 12px 40px; background: #6c757d; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; min-width: 160px;">
          <i class="fas fa-times" style="margin-right: 8px;"></i>
          Close Preview
        </button>
      `}
    </div>
  `;
  
  showModal(`Pay with ${methodName}`, modalContent, 'qr-code-modal');
}

// Complete payment after QR code scan
function completeQRPayment(method, total) {
  closeQRCodeModal();
  
  // Get table number
  const tableNumber = orderType.toLowerCase() === 'dine in' 
    ? (document.getElementById('tableNumber')?.value || '1')
    : 'N/A';
  
  // Use simple native confirm dialog
  const methodName = method === 'gcash' ? 'GCash' : 'PayMaya';
  const confirmMessage = `Confirm ${methodName} Payment:\n\n` +
    `Order Type: ${orderType}\n` +
    `Table: ${tableNumber}\n` +
    `Payment Method: ${methodName}\n` +
    `Total Amount: ₱${total.toFixed(2)}\n\n` +
    `Have you received payment confirmation in ${methodName}?`;
  
  if (!confirm(confirmMessage)) {
    return;
  }
  
  // Process payment
  completePayment(method, total, total, 0, tableNumber);
}

function initializeQRCodeImages() {
  // Create default QR code image if it doesn't exist
  const checkQRCodeImage = (imgSrc) => {
    const img = new Image();
    img.onload = function() {
      console.log(`${imgSrc} loaded successfully`);
    };
    img.onerror = function() {
      console.warn(`${imgSrc} not found, using default QR code`);
    };
    img.src = imgSrc;
  };
  
  // Check for QR code images
  checkQRCodeImage('/images/gcash_qr.png');
  checkQRCodeImage('/images/paymaya_qr.png');
  checkQRCodeImage('/images/default_qr.png');
}

// ===========================
// PAYMENT PROCESSING
// ===========================

function Payment() {
  console.log('Payment() called');
  console.log('currentOrder:', currentOrder);
  console.log('orderType:', orderType);
  console.log('selectedPaymentMethod:', selectedPaymentMethod);
  
  // Validation checks
  if (!Array.isArray(currentOrder) || currentOrder.length === 0) {
    alert("Please add items to the order first!");
    return;
  }
  
  if (!orderType || orderType.trim() === '') {
    alert("Please select an order type (Dine-in or Take-out)!");
    return;
  }
  
  if (!selectedPaymentMethod || selectedPaymentMethod.trim() === '') {
    alert("Please select a payment method!");
    return;
  }
  
  // Validate order items
  for (let i = 0; i < currentOrder.length; i++) {
    const item = currentOrder[i];
    if (!item || typeof item !== 'object') {
      alert(`Invalid item at position ${i + 1}!`);
      return;
    }
    
    if (!item.name || typeof item.price !== 'number' || typeof item.quantity !== 'number') {
      alert(`Invalid item data: ${JSON.stringify(item)}`);
      return;
    }
    
    if (item.price <= 0 || item.quantity <= 0) {
      alert(`Item "${item.name}" has invalid price or quantity!`);
      return;
    }
  }
  
  // Calculate totals with 12% VAT
  let subtotal = 0;
  let vatableAmount = 0;
  
  try {
    currentOrder.forEach(item => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      
      if (item.vatable === true || item.vatable === undefined) {
        vatableAmount += itemTotal;
      }
    });
    
    if (subtotal <= 0) {
      alert("Order total must be greater than 0!");
      return;
    }
    
    // Calculate VAT at 12%
    const vatAmount = parseFloat((vatableAmount * 0.12).toFixed(2));
    const total = parseFloat((subtotal + vatAmount).toFixed(2));
    
    console.log('Calculated amounts:', { subtotal, vatableAmount, vatAmount, total });
    
    // Get table number if dine-in
    const tableNumber = orderType.toLowerCase() === 'dine in' 
      ? (document.getElementById('tableNumber')?.value || '1')
      : 'N/A';
    
    // Process based on payment method
    switch(selectedPaymentMethod) {
      case 'cash':
        // Check if inputPayment field exists and has a value
        const inputPayment = document.getElementById('inputPayment');
        if (!inputPayment) {
          alert("Payment input field not found! Please refresh the page.");
          return;
        }
        
        // For cash payments, we need to validate the input
        if (!inputPayment.value.trim()) {
          alert("Please enter the cash amount received in the 'Cash Amount' field!");
          inputPayment.focus();
          return;
        }
        
        const paid = parseFloat(inputPayment.value);
        if (isNaN(paid)) {
          alert("Please enter a valid number for cash amount!");
          inputPayment.value = '';
          inputPayment.focus();
          return;
        }
        
        if (paid < total) {
          alert(`Insufficient payment!\n\nTotal: ₱${total.toFixed(2)}\nPaid: ₱${paid.toFixed(2)}\nShort: ₱${(total - paid).toFixed(2)}`);
          inputPayment.focus();
          inputPayment.select();
          return;
        }
        
        const change = parseFloat((paid - total).toFixed(2));
        
        // Use simple native confirm dialog
        const confirmMessage = `Confirm Cash Payment:\n\n` +
          `Order Type: ${orderType}\n` +
          `Table: ${tableNumber}\n` +
          `Payment Method: Cash\n` +
          `Total Amount: ₱${total.toFixed(2)}\n` +
          `Amount Paid: ₱${paid.toFixed(2)}\n` +
          `Change: ₱${change.toFixed(2)}\n\n` +
          `Proceed with payment?`;
        
        if (!confirm(confirmMessage)) {
          return;
        }
        
        // Process payment
        completePayment('cash', total, paid, change, tableNumber);
        break;
        
      case 'gcash':
      case 'paymaya':
        // Show QR code modal for digital payments (full payment mode)
        showQRCodeModal(selectedPaymentMethod, total, false);
        break;
        
      default:
        alert(`Unsupported payment method: ${selectedPaymentMethod}`);
        return;
    }
    
  } catch (error) {
    console.error('Error processing payment:', error);
    alert(`Payment processing error: ${error.message}`);
  }
}

// Complete payment processing
function completePayment(paymentMethod, total, paid, change, tableNumber) {
  // Generate order number
  const orderNumber = 'ORD' + Date.now().toString().slice(-6);
  
  // Calculate subtotal and VAT for receipt
  const subtotal = parseFloat(currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2));
  
  // Calculate VAT at 12% for receipt
  const vatableAmount = currentOrder
    .filter(item => item.vatable === true || item.vatable === undefined)
    .reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const vatAmount = parseFloat((vatableAmount * 0.12).toFixed(2));
  
  // Prepare order data for receipt
  const orderData = {
    orderNumber: orderNumber,
    type: orderType,
    tableNumber: tableNumber,
    paymentMethod: paymentMethod,
    items: [...currentOrder],
    subtotal: subtotal,
    vatAmount: vatAmount,
    total: total,
    amountPaid: paid,
    change: change,
    timestamp: new Date().toISOString()
  };
  
  console.log('Processing order:', orderData);
  
  // Show simple processing alert
  const methodName = paymentMethod === 'cash' ? 'Cash' : 
                    paymentMethod === 'gcash' ? 'GCash' : 'PayMaya';
  
  // Process payment
  setTimeout(async () => {
    try {
      // Print receipt
      await printReceipt(orderData);
      
      // Update stock after successful payment
      updateStockAfterPayment();
      
      // Clear order and reset UI
      resetOrderUI();
      
      // Show simple success message
      alert(`Payment Successful!\n\nOrder #: ${orderNumber}\nTotal: ₱${total.toFixed(2)}\nThank you!`);
      
    } catch (error) {
      console.error('Error completing payment:', error);      
      // Still clear order even if receipt fails
      updateStockAfterPayment();
      resetOrderUI();
    }
  }, 500);
}

function resetOrderUI() {
  // Clear current order
  currentOrder = [];
  
  // Reset UI elements
  renderOrder();
  renderMenu();
  
  // Reset displays
  const orderTypeDisplay = document.getElementById("orderTypeDisplay");
  if (orderTypeDisplay) orderTypeDisplay.textContent = "None";
  
  const paymentMethodDisplayEl = document.getElementById("paymentMethodDisplay");
  if (paymentMethodDisplayEl) {
    paymentMethodDisplayEl.textContent = "None";
  }
  
  // Reset payment buttons
  document.querySelectorAll('.payment-method-btn').forEach(btn => {
    btn.classList.remove('active');
    btn.style.backgroundColor = '';
    btn.style.color = '';
  });
  
  // Reset order type buttons
  document.querySelectorAll('.dineinandtakeout-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Reset table input
  const tableInput = document.getElementById('tableNumber');
  if (tableInput) {
    tableInput.value = '';
    tableInput.disabled = false;
    tableInput.placeholder = "Enter table #";
  }
  
  // Reset input payment
  const inputPayment = document.getElementById('inputPayment');
  if (inputPayment) {
    inputPayment.value = '';
    inputPayment.disabled = true;
    inputPayment.placeholder = "Select cash payment first";
  }
  
  // Hide change section
  const changeSection = document.getElementById('changeSection');
  if (changeSection) changeSection.style.display = 'none';
  
  // Reset order type and payment method
  orderType = null;
  selectedPaymentMethod = null;
  
  console.log('UI reset successfully');
}

function printReceipt(orderData) {
  return new Promise((resolve) => {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-PH', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const timeString = now.toLocaleTimeString('en-PH', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    let paymentMethodDisplay = "";
    switch(orderData.paymentMethod) {
      case 'paymaya': paymentMethodDisplay = "PayMaya"; break;
      case 'gcash': paymentMethodDisplay = "GCash"; break;
      case 'cash': paymentMethodDisplay = "Cash"; break;
      default: paymentMethodDisplay = "Cash";
    }
    
    const receiptContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt</title>
          <meta charset="UTF-8">
          <style>
            * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }
            
            @media print {
              @page {
                size: 80mm auto;
                margin: 0;
              }
              
              body {
                width: 80mm;
                margin: 0 auto;
                padding: 5mm;
                font-family: 'Courier New', monospace;
                font-size: 10pt;
                line-height: 1.3;
                background: white;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              
              .no-print {
                display: none !important;
              }
            }
            
            @media screen {
              body {
                font-family: 'Courier New', monospace;
                font-size: 10pt;
                line-height: 1.3;
                width: 80mm;
                margin: 0 auto;
                padding: 5mm;
                border: 1px dashed #ccc;
                background: white;
              }
            }
            
            .receipt-header {
              text-align: center;
              margin-bottom: 5mm;
              border-bottom: 2px solid #000;
              padding-bottom: 3mm;
            }
            
            .company-name {
              font-size: 12pt;
              font-weight: bold;
              text-transform: uppercase;
              margin-bottom: 2mm;
              letter-spacing: 1px;
            }
            
            .receipt-title {
              font-size: 11pt;
              font-weight: bold;
              margin: 2mm 0;
            }
            
            .receipt-info {
              text-align: center;
              font-size: 9pt;
              margin-bottom: 4mm;
              line-height: 1.2;
            }
            
            .payment-section {
              background: #f5f5f5;
              padding: 4mm;
              margin: 4mm 0;
              border: 1px solid #ddd;
              font-size: 10pt;
            }
            
            .payment-row {
              display: flex;
              justify-content: space-between;
              margin: 2mm 0;
            }
            
            .separator {
              border-top: 1px dashed #666;
              margin: 4mm 0;
            }
            
            .items-section {
              margin: 4mm 0;
            }
            
            .receipt-item {
              display: flex;
              justify-content: space-between;
              margin: 1.5mm 0;
              padding: 1mm 0;
              border-bottom: 0.5px dotted #ccc;
            }
            
            .item-name {
              flex: 3;
              text-align: left;
              font-size: 10pt;
            }
            
            .item-qty {
              flex: 1;
              text-align: center;
              padding: 0 3mm;
              font-size: 10pt;
            }
            
            .item-price {
              flex: 2;
              text-align: right;
              font-weight: bold;
              min-width: 22mm;
              font-size: 10pt;
              color: #000000; /* Black for all prices */
            }
            
            .summary-row {
              display: flex;
              justify-content: space-between;
              margin: 2mm 0;
              padding: 1mm 0;
              font-size: 10pt;
            }
            
            .total-row {
              border-top: 2px solid #000;
              padding-top: 3mm;
              margin-top: 3mm;
              font-weight: bold;
              font-size: 11pt;
              color: #000000; /* Black for total */
            }
            
            .receipt-footer {
              text-align: center;
              margin-top: 5mm;
              padding-top: 3mm;
              border-top: 1px solid #000;
              font-size: 8pt;
              line-height: 1.2;
            }
            
            .thank-you {
              text-align: center;
              margin-top: 4mm;
              font-weight: bold;
              font-size: 10pt;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            
            .print-btn {
              display: none;
            }
            
            @media screen {
              .print-btn {
                display: block;
                width: 100%;
                padding: 10px;
                margin-top: 20px;
                background: #010101;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 11pt;
                font-family: Arial, sans-serif;
              }
              
              .print-btn:hover {
                background: #000000;
              }
            }
          </style>
        </head>
        <body>
          <div class="receipt-header">
            <div class="company-name">G'RAY COUNTRYSIDE CAFE</div>
            <div class="receipt-title">ORDER RECEIPT</div>
          </div>
          
          <div class="receipt-info">
            ${dateString} • ${timeString}<br>
            Order #: ${orderData.orderNumber}<br>
            Type: ${orderData.type || 'Dine-in'} | Table: ${orderData.tableNumber || 'N/A'}
          </div>
          
          <div class="payment-section">
            <div class="payment-row">
              <span><strong>Payment Method:</strong></span>
              <span>${paymentMethodDisplay}</span>
            </div>
            ${orderData.paymentMethod === 'cash' ? `
              <div class="payment-row">
                <span>Total Amount:</span>
                <span style="color: #000000;">₱${orderData.total?.toFixed(2) || '0.00'}</span>
              </div>
              <div class="payment-row">
                <span>Amount Paid:</span>
                <span style="color: #000000;">₱${orderData.amountPaid?.toFixed(2) || '0.00'}</span>
              </div>
              <div class="payment-row" style="font-weight: bold;">
                <span>Change:</span>
                <span style="color: #000000;">₱${orderData.change?.toFixed(2) || '0.00'}</span>
              </div>
            ` : `
              <div class="payment-row">
                <span>Paid via ${paymentMethodDisplay}:</span>
                <span style="color: #000000;">₱${orderData.total?.toFixed(2) || '0.00'}</span>
              </div>
            `}
          </div>
          
          <div class="separator"></div>
          
          <div class="items-section">
            ${(orderData.items || []).map(item => `
              <div class="receipt-item">
                <div class="item-name">${item.name || 'Item'}</div>
                <div class="item-qty">x${item.quantity || 1}</div>
                <div class="item-price">₱${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</div>
              </div>
            `).join('')}
          </div>
          
          <div class="separator"></div>
          
          <div class="summary-row">
            <span>Subtotal:</span>
            <span style="color: #000000;">₱${orderData.subtotal?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="summary-row">
            <span>VAT (12%):</span>
            <span style="color: #000000;">₱${orderData.vatAmount?.toFixed(2) || '0.00'}</span>
          </div>
          <div class="summary-row total-row">
            <span>TOTAL AMOUNT:</span>
            <span style="color: #000000;">₱${orderData.total?.toFixed(2) || '0.00'}</span>
          </div>
          
          <div class="separator"></div>
          
          <div class="thank-you">
            THANK YOU FOR YOUR ORDER!
          </div>
          
          <div class="receipt-footer">
            *** END OF RECEIPT ***<br>
            Printed: ${dateString} ${timeString}<br>
            For inquiries: (02) 1234-5678
          </div>
          
          <button class="print-btn no-print" onclick="window.print()">Print Receipt</button>
          
          <script>
            document.addEventListener('DOMContentLoaded', function() {
              setTimeout(function() {
                window.print();
                setTimeout(function() {
                  window.close();
                }, 500);
              }, 100);
            });
          </script>
        </body>
      </html>
    `;
    
    try {
      const win = window.open('', '_blank', 'width=380,height=650');
      
      if (!win) {
        const blob = new Blob([receiptContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `receipt_${orderData.orderNumber}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        resolve();
        return;
      }
      
      win.document.write(receiptContent);
      win.document.close();
      
      setTimeout(() => {
        if (!win.closed) win.close();
        resolve();
      }, 2000);
      
    } catch (error) {
      console.error('Error:', error);
      resolve();
    }
  });
}

function calculateChangeBreakdown(change) {
  const denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 1, 0.25, 0.10, 0.05, 0.01];
  let remaining = change;
  const breakdown = {};
  
  for (const denom of denominations) {
    if (remaining >= denom - 0.001) { // Account for floating point errors
      const count = Math.floor(remaining / denom + 0.001);
      breakdown[denom.toFixed(2)] = count;
      remaining = Math.round((remaining - (count * denom)) * 100) / 100;
    }
  }
  
  return breakdown;
}

// ===========================
// ADDITIONAL UTILITY FUNCTIONS
// ===========================

function clearCurrentOrder() {
  if (currentOrder.length === 0) {
    alert("No items to clear");
    return;
  }
  
  if (confirm(`Clear current order with ${currentOrder.length} item(s)?`)) {
    currentOrder = [];
    renderOrder();
    
    // Reset input payment if it exists
    const inputPayment = document.getElementById('inputPayment');
    if (inputPayment) {
      inputPayment.value = '';
    }
    
    // Hide change section
    const changeSection = document.getElementById('changeSection');
    if (changeSection) {
      changeSection.style.display = 'none';
    }
    
    alert("Order cleared successfully");
  }
}

function filterCategory(category) {
  // Map button categories to product catalog categories
  const categoryMapping = {
    'all': 'all',
    'Rice Bowl Meals': 'Rice',
    'Hot Sizzlers': 'Sizzling',
    'Party Tray': 'Party',
    'Drinks': 'Drink',
    'Coffee': 'Cafe',
    'Milk Tea': 'Milk',
    'Frappe': 'Frappe',
    'Snack & Appetizer': 'Snack & Appetizer',
    'Budget Meals Served with Rice': 'Budget Meals Served with Rice',
    'Specialties': 'Specialties'
  };
  
  // Get the actual category name from mapping
  const actualCategory = categoryMapping[category] || category;
  currentCategory = actualCategory;
  console.log(`Filtering category: ${category} -> ${actualCategory}`);
  renderMenu();
  
  // Update category button active states
  document.querySelectorAll('.category-btn').forEach(btn => {
    const btnCategory = btn.getAttribute('data-category');
    if (btnCategory === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
  renderMenu();
  
  // Set default order type to Dine In
  if (!orderType) {
    setDineIn();
  }
  
  // Initialize QR code images
  initializeQRCodeImages();
  
  // Initialize category buttons if they exist
  const categoryButtons = document.querySelectorAll('.category-btn');
  if (categoryButtons.length > 0) {
    categoryButtons.forEach(btn => {
      const category = btn.getAttribute('data-category');
      btn.addEventListener('click', () => filterCategory(category));
      
      // Set active state for "All" button by default
      if (category === 'all') {
        btn.classList.add('active');
      }
    });
  } else {
    console.log('No category buttons found. Make sure your HTML has buttons with class="category-btn"');
  }
  
  // Initialize search functionality
  const searchInput = document.querySelector('input[type="text"][placeholder*="Search"]');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchFood(e.target.value);
    });
  }
  
  console.log('POS System with QR code support initialized');
});