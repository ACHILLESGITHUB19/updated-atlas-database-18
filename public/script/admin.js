// Debounced search function
let = searchTimeout;

document.querySelector('form').addEventListener('submit', function(e) {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  if (!username || !password) {
    e.preventDefault();
    alert('Please fill in all required fields');
    return;
  }
  
  if (password.length < 6) {
    e.preventDefault();
    alert('Password must be at least 6 characters long');
    return;
  }
});

function showSection(sectionId) {  
    document.querySelectorAll('.section-content').forEach(section => {
    section.classList.remove('active-section');
  });
  
  document.getElementById(sectionId + 'Section').classList.add('active-section');
  
  document.querySelectorAll('.dashboard-menu a').forEach(item => {
    item.classList.remove('active');
  });
  event.target.classList.add('active');
}

// Empty inventory to start
let inventoryData = [];

// Debounce search timer
let searchTimeout;

// Initialize inventory
function initInventory() {
  updateInventorySummary();
  renderInventoryGrid();
  loadCategories();
}

// Update summary cards
function updateInventorySummary() {
  const totalItems = inventoryData.length;
  const lowStock = inventoryData.filter(item => {
    const status = getStockStatus(item);
    return status === 'low' || status === 'critical';
  }).length;
  const outOfStock = inventoryData.filter(item => item.stock === 0).length;
  const totalValue = inventoryData.reduce((sum, item) => sum + (item.price * item.stock), 0);

  if (document.getElementById('totalInventoryItems')) document.getElementById('totalInventoryItems').textContent = totalItems;
  if (document.getElementById('lowStockCount')) document.getElementById('lowStockCount').textContent = lowStock;
  if (document.getElementById('outOfStockCount')) document.getElementById('outOfStockCount').textContent = outOfStock;
  if (document.getElementById('inventoryValue')) document.getElementById('inventoryValue').textContent = `₱${totalValue.toFixed(2)}`;
}

// Render inventory grid
function renderInventoryGrid(items = inventoryData) {
  const grid = document.getElementById('inventoryGrid');
  if (!grid) return;
  grid.innerHTML = '';

  if (items.length === 0) {
    grid.innerHTML = `<p style="text-align:center; color: #555;">No items found.</p>`;
    return;
  }

  const categoryColors = {
    'Meal': '#e74c3c',
    'Hot Sizzlers': '#3498db',
    'Party Tray': '#2ecc71',
    'Drinks': '#9b59b6',
    'Coffee': '#f39c12',
    'Milk Tea': '#1abc9c',
    'Frappe': '#8e44ad',
    'Snacks & Appetizer': '#f1c40f',
    'Budget Meals Served with Rice': '#e67e22',
    'Specialties': '#34495e'
  };

  items.forEach(item => {
    const status = getStockStatus(item);
    const stockPercentage = item.threshold ? Math.min(100, (item.stock / item.threshold) * 100) : 100;

    const card = document.createElement('div');
    card.className = 'inventory-item-card';
    card.innerHTML = `
      <div class="item-header">
        <span class="item-category" style="background: ${categoryColors[item.category] || '#7f8c8d'}; color: white;">
          ${item.category || 'UNCATEGORIZED'}
        </span>
        <span class="stock-status ${status}">${status.toUpperCase()}</span>
      </div>
      <h4 class="item-name">${item.name || 'Unnamed Item'}</h4>
      <div class="item-details">
        <span class="item-price">₱${item.price ? item.price.toFixed(2) : '0.00'}</span>
        <div class="item-stock">
          <span class="stock-value">${item.stock || 0} ${item.unit || ''}</span>
        </div>
      </div>
      <div class="stock-bar">
        <div class="stock-fill ${status}" style="width: ${stockPercentage}%"></div>
      </div>
      <div class="item-actions">
        <button class="action-btn edit-btn" onclick="editItem(${item.id || 0})">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="action-btn restock-btn" onclick="restockItem(${item.id || 0})">
          <i class="fas fa-plus"></i> Restock
        </button>
        <button class="action-btn delete-btn" onclick="deleteItem(${item.id || 0})">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Get stock status
function getStockStatus(item) {
  if (!item) return 'out';
  if (item.stock === 0) return 'out';
  if (item.critical && item.stock <= item.critical) return 'critical';
  if (item.threshold && item.stock <= item.threshold) return 'low';
  return 'sufficient';
}

// Load categories into filter
function loadCategories() {
  const categoryFilter = document.getElementById('categoryFilter');
  if (!categoryFilter) return;

  // Remove all except 'all'
  const selectedValue = categoryFilter.value || 'all';
  categoryFilter.innerHTML = `<option value="all">All Categories</option>`;

  const categories = [...new Set(inventoryData.map(item => item.category).filter(Boolean))];
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });

  categoryFilter.value = selectedValue;
}

// Filter inventory
function filterInventory() {
  const statusFilter = document.getElementById('statusFilter')?.value || 'all';
  const categoryFilter = document.getElementById('categoryFilter')?.value || 'all';

  let filteredItems = inventoryData;

  if (categoryFilter !== 'all') filteredItems = filteredItems.filter(item => item.category === categoryFilter);
  if (statusFilter !== 'all') filteredItems = filteredItems.filter(item => getStockStatus(item) === statusFilter);

  renderInventoryGrid(filteredItems);
}

// Search inventory
function searchInventory(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    const filteredItems = inventoryData.filter(item =>
      (item.name || '').toLowerCase().includes(query.toLowerCase()) ||
      (item.category || '').toLowerCase().includes(query.toLowerCase())
    );
    renderInventoryGrid(filteredItems);
  }, 300);
}

// Restock modal functions
function showRestockModal() {
  const modal = document.getElementById('restockModal');
  const restockContent = document.getElementById('restockContent');

  if (!modal || !restockContent) return;

  restockContent.innerHTML = `
    <div class="modal-body">
      <form id="restockForm" onsubmit="submitRestock(event)">
        <div class="form-group">
          <label for="restockItem">Select Item</label>
          <select id="restockItem" required>
            <option value="">Select an item</option>
            ${inventoryData.map(item => `<option value="${item.id}">${item.name} (Current: ${item.stock || 0} ${item.unit || ''})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="restockQuantity">Quantity to Add</label>
          <input type="number" id="restockQuantity" min="1" required>
        </div>
        <div class="form-group">
          <label for="restockNotes">Notes (Optional)</label>
          <textarea id="restockNotes" rows="3" placeholder="Add notes..."></textarea>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" onclick="closeRestockModal()">Cancel</button>
          <button type="submit" class="btn-primary">Restock</button>
        </div>
      </form>
    </div>
  `;

  modal.style.display = 'flex';
}

function closeRestockModal() {
  const modal = document.getElementById('restockModal');
  if (modal) modal.style.display = 'none';
}

function submitRestock(event) {
  event.preventDefault();
  const itemId = parseInt(document.getElementById('restockItem').value);
  const quantity = parseInt(document.getElementById('restockQuantity').value);

  const item = inventoryData.find(i => i.id === itemId);
  if (item && quantity > 0) {
    item.stock = (item.stock || 0) + quantity;
    updateInventorySummary();
    renderInventoryGrid();
    closeRestockModal();
    alert(`Added ${quantity} ${item.unit || ''} to ${item.name}`);
  }
}

// Edit, Restock, Delete
function editItem(id) { alert('Edit feature not implemented'); }
function restockItem(id) { alert('Restock feature not implemented'); }
function deleteItem(id) { alert('Delete feature not implemented'); }

// Export inventory
function exportInventory() {
  const dataStr = JSON.stringify(inventoryData, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  const link = document.createElement('a');
  link.href = dataUri;
  link.download = 'inventory_export.json';
  link.click();
}

// Debounce search
function debounceSearch(query) { searchInventory(query); }

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  initInventory();
});

  // ==================== SIMPLE MENU MANAGEMENT API ====================

// In-memory storage for menu items (in production, use a database)
let menuItems = [
  {
    id: "1",
    name: "Korean Spicy Bulgogi",
    description: "Spicy Korean-style pork bulgogi with rice",
    price: 120,
    category: "Rice Meals",
    stock: 15,
    image: "",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "2",
    name: "Iced Coffee",
    description: "Cold brewed coffee with milk",
    price: 75,
    category: "Drinks",
    stock: 30,
    image: "",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "3",
    name: "French Fries",
    description: "Crispy golden fries with ketchup",
    price: 65,
    category: "Snacks",
    stock: 2,
    image: "",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// GET all menu items
app.get("/api/menu-items", (req, res) => {
  res.json(menuItems);
});

// GET single menu item
app.get("/api/menu-items/:id", (req, res) => {
  const item = menuItems.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

// POST create new menu item
app.post("/api/menu-items", (req, res) => {
  const { name, description, price, category, stock, image } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({ message: "Name, price, and category are required" });
  }
  
  const newItem = {
    id: Date.now().toString(),
    name,
    description: description || "",
    price: parseFloat(price),
    category,
    stock: parseInt(stock) || 0,
    image: image || "",
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  menuItems.push(newItem);
  res.status(201).json({ message: "Item created", item: newItem });
});

// PUT update menu item
app.put("/api/menu-items/:id", (req, res) => {
  const { name, description, price, category, stock, image } = req.body;
  const index = menuItems.findIndex(i => i.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }
  
  menuItems[index] = {
    ...menuItems[index],
    name: name || menuItems[index].name,
    description: description || menuItems[index].description,
    price: price ? parseFloat(price) : menuItems[index].price,
    category: category || menuItems[index].category,
    stock: stock !== undefined ? parseInt(stock) : menuItems[index].stock,
    image: image || menuItems[index].image,
    updatedAt: new Date()
  };
  
  res.json({ message: "Item updated", item: menuItems[index] });
});

// DELETE menu item
app.delete("/api/menu-items/:id", (req, res) => {
  const index = menuItems.findIndex(i => i.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }
  
  menuItems.splice(index, 1);
  res.json({ message: "Item deleted" });
});

// RESTOCK endpoint (for staff dashboard)
app.post("/api/menu-items/:id/restock", (req, res) => {
  const { quantity } = req.body;
  const index = menuItems.findIndex(i => i.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }
  
  if (!quantity || quantity <= 0) {
    return res.status(400).json({ message: "Valid quantity required" });
  }
  
  menuItems[index].stock += parseInt(quantity);
  menuItems[index].updatedAt = new Date();
  
  res.json({ 
    message: `Restocked ${quantity} units`, 
    item: menuItems[index] 
  });
});

function debounceSearch(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    const menuItems = document.querySelectorAll('.dashboard-menu a');
    menuItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if(query.trim() !== '' && text.includes(query.toLowerCase())) {
        item.style.backgroundColor = '#34495e';
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        item.style.backgroundColor = '';
      }
    });
  }, 300);
}

// Show day sales modal (data to be populated dynamically)
function showDaySales(day, salesData = []) {
  const modal = document.getElementById('daySalesModal');
  const title = document.getElementById('modalDayTitle');
  const details = document.getElementById('salesDetails');
  
  title.textContent = `${day} Sales Details`;
  
  let total = 0;
  let html = '';
  
  salesData.forEach(sale => {
    const amountNum = parseFloat(sale.amount.replace('₱', '').replace(',', '')) || 0;
    total += amountNum;
    
    html += `
      <div class="sales-item">
        <span>${sale.item}</span>
        <span>${sale.quantity} × ₱${(amountNum / sale.quantity || 0).toFixed(2)}</span>
        <span>${sale.amount}</span>
      </div>
    `;
  });
  
  html += `
    <div class="sales-total">
      <div style="display: flex; justify-content: space-between;">
        <span>Total Sales:</span>
        <span>₱${total.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
      </div>
    </div>
  `;
  
  details.innerHTML = html;
  modal.style.display = 'flex';
}

// Close modal
function closeModal() {
  document.getElementById('daySalesModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('daySalesModal');
  if (event.target === modal) closeModal();
}

// Logout handler
function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = '/logout';
  }
}

// Menu section click (for demo navigation)
function showSection(sectionId) {
  document.querySelectorAll('.dashboard-menu a').forEach(item => item.classList.remove('active'));
  event.target.classList.add('active');
  console.log('Switching to section:', sectionId);
}

document.addEventListener('DOMContentLoaded', () => {
  const menuItems = document.querySelectorAll('.dashboard-menu a');
  menuItems.forEach(item => {
    const href = item.getAttribute('href');
    if(href === '' || href.startsWith('javascript:')) {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.textContent.trim().toLowerCase();
        showSection(section);
      });
    }
  });
});