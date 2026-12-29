
import React, { useMemo, useState } from "react";
import {
  LayoutDashboard, ShoppingBag, Package, MessageCircle, Wrench,
  Settings, Users, HelpCircle, Search, Bell, Menu, X, Plus,
  Pencil, Trash2, Eye, TrendingUp, TrendingDown, IndianRupee,
  ShoppingCart, UserRound, PackageCheck, ChevronDown, ChevronRight,
  Download, Tag, Boxes, FileText, Send, MoreHorizontal, Filter,
  CalendarDays, CheckCircle2, Clock, Truck, XCircle, LogOut,
  Store, ShieldCheck, Save, ArrowUpRight, Star
} from "lucide-react";
import "./AdminDashboard.css";

const initialProducts = [
  { id: 1, name: "गौ अर्क", english: "Cow Ark", category: "गौ उत्पाद", price: 250, mrp: 300, stock: 45, status: "Active", featured: true },
  { id: 2, name: "पंचगव्य साबुन", english: "Panchgavya Soap", category: "स्किन केयर", price: 80, mrp: 100, stock: 120, status: "Active", featured: true },
  { id: 3, name: "गौ घृत", english: "Cow Ghee", category: "खाद्य उत्पाद", price: 650, mrp: 750, stock: 8, status: "Active", featured: false },
  { id: 4, name: "गोबर के दीपक", english: "Cow Dung Diya", category: "पूजा सामग्री", price: 120, mrp: 150, stock: 0, status: "Out of Stock", featured: false },
  { id: 5, name: "हवन सामग्री", english: "Havan Samagri", category: "पूजा सामग्री", price: 180, mrp: 220, stock: 32, status: "Active", featured: true }
];

const initialOrders = [
  { id: "AGH1025", customer: "Rahul Sharma", date: "28 Dec 2026", amount: 850, payment: "Paid", status: "Delivered" },
  { id: "AGH1024", customer: "Priya Verma", date: "27 Dec 2026", amount: 450, payment: "Paid", status: "Shipped" },
  { id: "AGH1023", customer: "Amit Patel", date: "26 Dec 2026", amount: 1200, payment: "Pending", status: "Processing" },
  { id: "AGH1022", customer: "Neha Singh", date: "25 Dec 2026", amount: 650, payment: "Paid", status: "Pending" },
  { id: "AGH1021", customer: "Rohit Gupta", date: "24 Dec 2026", amount: 320, payment: "Paid", status: "Cancelled" }
];

const initialUsers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@example.com", phone: "9876543210", orders: 5, role: "Customer" },
  { id: 2, name: "Priya Verma", email: "priya@example.com", phone: "9876543211", orders: 8, role: "Customer" },
  { id: 3, name: "Amit Patel", email: "amit@example.com", phone: "9876543212", orders: 2, role: "Customer" },
  { id: 4, name: "Neha Singh", email: "neha@example.com", phone: "9876543213", orders: 4, role: "Customer" }
];

const navigation = [
  { label: "Home", icon: LayoutDashboard },
  { label: "Overview", icon: TrendingUp },
  { label: "Orders", icon: ShoppingBag },
  { label: "Products", icon: Package },
  { label: "Chat", icon: MessageCircle },
  { label: "Tools", icon: Wrench },
  { label: "Settings", icon: Settings },
  { label: "Manage Users", icon: Users },
  { label: "Help", icon: HelpCircle }
];

function StatCard({ title, value, change, icon: Icon, tone }) {
  return (
    <div className="ad-stat-card">
      <div className={`ad-stat-icon ${tone}`}><Icon size={21} /></div>
      <div className="ad-stat-info">
        <span>{title}</span>
        <strong>{value}</strong>
        <small className="ad-stat-change"><TrendingUp size={13} /> {change}</small>
      </div>
    </div>
  );
}

function StatusBadge({ value }) {
  const className = value.toLowerCase().replaceAll(" ", "-");
  return <span className={`ad-status ${className}`}>{value}</span>;
}

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [users, setUsers] = useState(initialUsers);
  const [productModal, setProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: "", english: "", category: "गौ उत्पाद", price: "", mrp: "", stock: "", status: "Active"
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [chatMessage, setChatMessage] = useState("");
  const [activeChat, setActiveChat] = useState("Rahul Sharma");
  const [messages, setMessages] = useState([
    { from: "customer", text: "नमस्ते, मेरा order कब तक पहुंचेगा?" },
    { from: "admin", text: "नमस्ते! आपका order जल्द ही पहुंच जाएगा।" }
  ]);
  const [couponForm, setCouponForm] = useState({ code: "", discount: "", type: "Percentage" });
  const [coupons, setCoupons] = useState([
    { code: "WELCOME10", discount: "10%", status: "Active" },
    { code: "GAUSEVA20", discount: "20%", status: "Active" }
  ]);
  const [settings, setSettings] = useState({
    storeName: "अघन्या श्री गौ उत्पाद केंद्र",
    email: "info@aghanya.com",
    phone: "9876543210",
    address: "इंदौर, मध्य प्रदेश, भारत"
  });
  const [notification, setNotification] = useState("");

  const filteredProducts = useMemo(() => products.filter((p) =>
    `${p.name} ${p.english} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  ), [products, search]);

  const filteredOrders = useMemo(() => orders.filter((o) =>
    `${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(search.toLowerCase())
  ), [orders, search]);

  const filteredUsers = useMemo(() => users.filter((u) =>
    `${u.name} ${u.email} ${u.phone}`.toLowerCase().includes(search.toLowerCase())
  ), [users, search]);

  const showNotice = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 2500);
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ name: "", english: "", category: "गौ उत्पाद", price: "", mrp: "", stock: "", status: "Active" });
    setProductModal(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({ ...product, price: String(product.price), mrp: String(product.mrp), stock: String(product.stock) });
    setProductModal(true);
  };

  const saveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.price) {
      showNotice("कृपया Product का नाम और Price भरें।");
      return;
    }
    const saved = {
      ...productForm,
      price: Number(productForm.price),
      mrp: Number(productForm.mrp || productForm.price),
      stock: Number(productForm.stock || 0),
      featured: editingProduct?.featured || false
    };
    if (editingProduct) {
      setProducts(products.map((p) => p.id === editingProduct.id ? { ...saved, id: p.id } : p));
      showNotice("Product update हो गया!");
    } else {
      setProducts([{ ...saved, id: Date.now() }, ...products]);
      showNotice("नया Product add हो गया!");
    }
    setProductModal(false);
  };

  const deleteProduct = (id) => {
    if (window.confirm("क्या आप इस Product को delete करना चाहते हैं?")) {
      setProducts(products.filter((p) => p.id !== id));
      showNotice("Product delete हो गया।");
    }
  };

  const updateOrderStatus = (id, status) => {
    setOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
    setSelectedOrder(null);
    showNotice("Order status update हो गया।");
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setMessages([...messages, { from: "admin", text: chatMessage }]);
    setChatMessage("");
  };

  const addCoupon = (e) => {
    e.preventDefault();
    if (!couponForm.code.trim() || !couponForm.discount) return;
    setCoupons([...coupons, {
      code: couponForm.code.toUpperCase(),
      discount: `${couponForm.discount}${couponForm.type === "Percentage" ? "%" : "₹"}`,
      status: "Active"
    }]);
    setCouponForm({ code: "", discount: "", type: "Percentage" });
    showNotice("Coupon add हो गया!");
  };

  const deleteCoupon = (code) => {
    setCoupons(coupons.filter((c) => c.code !== code));
    showNotice("Coupon delete हो गया।");
  };

  const updateUserRole = (id, role) => {
    setUsers(users.map((u) => u.id === id ? { ...u, role } : u));
    showNotice("User role update हो गया।");
  };

  const pageTitle = activePage === "Home" ? "Dashboard" : activePage;

  const renderHome = () => (
    <>
      <div className="ad-welcome">
        <div>
          <span className="ad-eyebrow">WELCOME BACK, ADMIN</span>
          <h2>नमस्ते! आपका स्वागत है 👋</h2>
          <p>यहाँ से आप अपने स्टोर की सभी गतिविधियाँ manage कर सकते हैं।</p>
        </div>
        <div className="ad-welcome-date"><CalendarDays size={17} /> 29 December 2026</div>
      </div>
      <div className="ad-stats-grid">
        <StatCard title="Total Revenue" value="₹1,25,450" change="+12.5% this month" icon={IndianRupee} tone="purple" />
        <StatCard title="Total Orders" value="248" change="+8.2% this month" icon={ShoppingCart} tone="orange" />
        <StatCard title="Total Customers" value="186" change="+14.3% this month" icon={UserRound} tone="green" />
        <StatCard title="Total Products" value={products.length} change="Store inventory" icon={PackageCheck} tone="blue" />
      </div>
      <div className="ad-home-grid">
        <section className="ad-panel ad-chart-panel">
          <div className="ad-panel-heading">
            <div><h3>Sales Overview</h3><p>पिछले 7 दिनों की बिक्री</p></div>
            <select className="ad-select-small" defaultValue="7 days">
              <option>7 days</option><option>30 days</option><option>12 months</option>
            </select>
          </div>
          <div className="ad-chart">
            {[42, 65, 48, 82, 58, 92, 72].map((height, i) => (
              <div className="ad-chart-column" key={i}>
                <div className="ad-chart-bar-wrap"><div className="ad-chart-bar" style={{ height: `${height}%` }} /></div>
                <span>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</span>
              </div>
            ))}
          </div>
          <div className="ad-chart-total"><strong>₹42,850</strong><span><TrendingUp size={14} /> 18.6% compared to last week</span></div>
        </section>
        <section className="ad-panel">
          <div className="ad-panel-heading"><div><h3>Top Selling Products</h3><p>सबसे ज्यादा बिकने वाले products</p></div></div>
          {products.slice(0, 4).map((p, i) => (
            <div className="ad-top-product" key={p.id}>
              <div className="ad-product-number">{i + 1}</div>
              <div className="ad-top-product-info"><strong>{p.name}</strong><span>{p.category}</span></div>
              <strong>₹{p.price}</strong>
            </div>
          ))}
        </section>
      </div>
      <section className="ad-panel ad-recent-panel">
        <div className="ad-panel-heading">
          <div><h3>Recent Orders</h3><p>आपके स्टोर के हाल के orders</p></div>
          <button className="ad-text-button" onClick={() => setActivePage("Orders")}>सभी Orders <ArrowUpRight size={15} /></button>
        </div>
        {renderOrdersTable(orders.slice(0, 4))}
      </section>
    </>
  );

  function renderOrdersTable(list) {
    return (
      <div className="ad-table-scroll">
        <table className="ad-table">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Amount</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.id}>
                <td className="ad-order-id">#{o.id}</td><td>{o.customer}</td><td>{o.date}</td>
                <td>₹{o.amount.toLocaleString("en-IN")}</td><td><StatusBadge value={o.payment} /></td>
                <td><StatusBadge value={o.status} /></td>
                <td><button className="ad-icon-button" title="View order" onClick={() => setSelectedOrder(o)}><Eye size={17} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <div className="ad-empty">कोई order नहीं मिला।</div>}
      </div>
    );
  }

  const renderOverview = () => (
    <>
      <div className="ad-stats-grid">
        <StatCard title="Total Revenue" value="₹1,25,450" change="+12.5% this month" icon={IndianRupee} tone="purple" />
        <StatCard title="Total Orders" value="248" change="+8.2% this month" icon={ShoppingCart} tone="orange" />
        <StatCard title="Total Customers" value="186" change="+14.3% this month" icon={UserRound} tone="green" />
        <StatCard title="Total Products" value={products.length} change="Store inventory" icon={PackageCheck} tone="blue" />
      </div>
      <div className="ad-home-grid">
        <section className="ad-panel ad-chart-panel">
          <div className="ad-panel-heading"><div><h3>Monthly Sales</h3><p>महीने के अनुसार बिक्री (Demo)</p></div></div>
          <div className="ad-chart">
            {[35, 50, 45, 70, 62, 88, 75, 95, 68, 82, 90, 100].map((height, i) => (
              <div className="ad-chart-column" key={i}><div className="ad-chart-bar-wrap"><div className="ad-chart-bar" style={{ height: `${height}%` }} /></div><span>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>
            ))}
          </div>
        </section>
        <section className="ad-panel">
          <div className="ad-panel-heading"><div><h3>Inventory Summary</h3><p>Product stock की स्थिति</p></div></div>
          <div className="ad-inventory-row"><span>In Stock</span><strong>{products.filter(p => p.stock > 8).length} Products</strong></div>
          <div className="ad-inventory-row"><span>Low Stock</span><strong className="ad-warning-text">{products.filter(p => p.stock > 0 && p.stock <= 8).length} Products</strong></div>
          <div className="ad-inventory-row"><span>Out of Stock</span><strong className="ad-danger-text">{products.filter(p => p.stock === 0).length} Products</strong></div>
        </section>
      </div>
    </>
  );

  const renderProducts = () => (
    <section className="ad-panel">
      <div className="ad-panel-heading ad-list-heading">
        <div><h3>All Products</h3><p>अपने store के products manage करें</p></div>
        <button className="ad-primary-button" onClick={openAddProduct}><Plus size={17} /> Add Product</button>
      </div>
      <div className="ad-table-scroll">
        <table className="ad-table">
          <thead><tr><th>Product Name</th><th>Category</th><th>Price</th><th>MRP</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id}>
                <td><div className="ad-product-cell"><div className="ad-product-placeholder"><Package size={19} /></div><div><strong>{p.name}</strong><small>{p.english}</small></div></div></td>
                <td>{p.category}</td><td>₹{p.price}</td><td>₹{p.mrp}</td>
                <td><span className={p.stock <= 8 ? "ad-warning-text" : ""}>{p.stock}</span></td>
                <td><StatusBadge value={p.stock === 0 ? "Out of Stock" : p.status} /></td>
                <td><div className="ad-actions"><button className="ad-icon-button" title="Edit" onClick={() => openEditProduct(p)}><Pencil size={16} /></button><button className="ad-icon-button danger" title="Delete" onClick={() => deleteProduct(p.id)}><Trash2 size={16} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredProducts.length === 0 && <div className="ad-empty">कोई Product नहीं मिला।</div>}
      </div>
    </section>
  );

  const renderOrders = () => (
    <section className="ad-panel">
      <div className="ad-panel-heading"><div><h3>All Orders</h3><p>Customer orders और delivery status manage करें</p></div><button className="ad-outline-button" onClick={() => showNotice("Demo report तैयार है।") }><Download size={16} /> Export</button></div>
      {renderOrdersTable(filteredOrders)}
    </section>
  );

  const renderChat = () => (
    <div className="ad-chat-layout">
      <section className="ad-panel ad-chat-contacts">
        <h3>Messages</h3>
        {["Rahul Sharma", "Priya Verma", "Amit Patel"].map((name, i) => (
          <button className={`ad-contact ${activeChat === name ? "active" : ""}`} key={name} onClick={() => setActiveChat(name)}>
            <div className="ad-avatar">{name.charAt(0)}</div><div><strong>{name}</strong><small>{["Order status पूछ रहे हैं", "Product की जानकारी चाहिए", "धन्यवाद!"][i]}</small></div><span className="ad-online-dot" />
          </button>
        ))}
      </section>
      <section className="ad-panel ad-chat-window">
        <div className="ad-chat-header"><div className="ad-avatar">{activeChat.charAt(0)}</div><div><strong>{activeChat}</strong><small>Customer support conversation</small></div></div>
        <div className="ad-chat-messages">
          {messages.map((m, i) => <div key={i} className={`ad-message ${m.from === "admin" ? "sent" : "received"}`}>{m.text}</div>)}
        </div>
        <form className="ad-chat-compose" onSubmit={sendMessage}><input value={chatMessage} onChange={e => setChatMessage(e.target.value)} placeholder="अपना message लिखें..." /><button type="submit"><Send size={17} /></button></form>
      </section>
    </div>
  );

  const renderTools = () => (
    <div className="ad-tools-grid">
      <section className="ad-panel">
        <div className="ad-panel-heading"><div><h3><Tag size={18} /> Coupon Management</h3><p>Discount coupons बनाएँ और manage करें</p></div></div>
        <form className="ad-coupon-form" onSubmit={addCoupon}>
          <label>Coupon Code<input value={couponForm.code} onChange={e => setCouponForm({ ...couponForm, code: e.target.value })} placeholder="e.g. SAVE10" /></label>
          <div className="ad-form-two"><label>Discount<input type="number" min="1" value={couponForm.discount} onChange={e => setCouponForm({ ...couponForm, discount: e.target.value })} placeholder="10" /></label><label>Type<select value={couponForm.type} onChange={e => setCouponForm({ ...couponForm, type: e.target.value })}><option>Percentage</option><option>Fixed</option></select></label></div>
          <button className="ad-primary-button" type="submit"><Plus size={16} /> Create Coupon</button>
        </form>
        <div className="ad-coupon-list">{coupons.map(c => <div className="ad-coupon-item" key={c.code}><div><strong>{c.code}</strong><small>{c.discount} discount</small></div><button className="ad-icon-button danger" onClick={() => deleteCoupon(c.code)}><Trash2 size={16} /></button></div>)}</div>
      </section>
      <section className="ad-panel">
        <div className="ad-panel-heading"><div><h3><Boxes size={18} /> Inventory Tools</h3><p>Stock की जानकारी</p></div></div>
        <div className="ad-inventory-row"><span>Total Products</span><strong>{products.length}</strong></div>
        <div className="ad-inventory-row"><span>Low Stock (8 या कम)</span><strong className="ad-warning-text">{products.filter(p => p.stock > 0 && p.stock <= 8).length}</strong></div>
        <div className="ad-inventory-row"><span>Out of Stock</span><strong className="ad-danger-text">{products.filter(p => p.stock === 0).length}</strong></div>
        <button className="ad-outline-button ad-full-button" onClick={() => setActivePage("Products")}>Manage Inventory <ChevronRight size={16} /></button>
      </section>
      <section className="ad-panel">
        <div className="ad-panel-heading"><div><h3><FileText size={18} /> Reports</h3><p>Store reports</p></div></div>
        <p className="ad-muted-copy">Sales और order की demo report export करने के लिए नीचे क्लिक करें।</p>
        <button className="ad-outline-button ad-full-button" onClick={() => showNotice("Demo sales report तैयार है।")}><Download size={16} /> Download Sales Report</button>
        <button className="ad-outline-button ad-full-button" onClick={() => showNotice("Demo inventory report तैयार है।")}><Download size={16} /> Download Inventory Report</button>
      </section>
    </div>
  );

  const renderSettings = () => (
    <section className="ad-panel ad-settings-panel">
      <div className="ad-panel-heading"><div><h3>Store Settings</h3><p>अपने store की basic जानकारी update करें</p></div></div>
      <form className="ad-settings-form" onSubmit={e => { e.preventDefault(); showNotice("Settings demo में save हो गईं।"); }}>
        <label>Store Name<input value={settings.storeName} onChange={e => setSettings({ ...settings, storeName: e.target.value })} /></label>
        <label>Email Address<input type="email" value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} /></label>
        <label>Phone Number<input value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} /></label>
        <label>Store Address<textarea rows="3" value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} /></label>
        <button className="ad-primary-button" type="submit"><Save size={16} /> Save Settings</button>
      </form>
      <div className="ad-settings-note"><ShieldCheck size={19} /><div><strong>Admin Security</strong><p>Admin roles और permissions को आगे backend integration के समय सुरक्षित तरीके से लागू करेंगे।</p></div></div>
    </section>
  );

  const renderUsers = () => (
    <section className="ad-panel">
      <div className="ad-panel-heading"><div><h3>Manage Users</h3><p>Customer details और roles manage करें</p></div></div>
      <div className="ad-table-scroll"><table className="ad-table">
        <thead><tr><th>Customer</th><th>Phone</th><th>Total Orders</th><th>Role</th></tr></thead>
        <tbody>{filteredUsers.map(u => <tr key={u.id}><td><div className="ad-user-cell"><div className="ad-avatar">{u.name.charAt(0)}</div><div><strong>{u.name}</strong><small>{u.email}</small></div></div></td><td>{u.phone}</td><td>{u.orders}</td><td><select className="ad-role-select" value={u.role} onChange={e => updateUserRole(u.id, e.target.value)}><option>Customer</option><option>Admin</option></select></td></tr>)}</tbody>
      </table>{filteredUsers.length === 0 && <div className="ad-empty">कोई User नहीं मिला।</div>}</div>
    </section>
  );

  const renderHelp = () => (
    <div className="ad-help-grid">
      <section className="ad-panel"><div className="ad-help-icon"><HelpCircle size={26} /></div><h3>Admin Help Center</h3><p>Dashboard इस्तेमाल करने में मदद चाहिए? नीचे common topics देखें।</p>
        {["Product कैसे add करें?", "Order status कैसे update करें?", "Coupon कैसे बनाएँ?", "Customer role कैसे बदलें?"].map((q, i) => <details className="ad-faq" key={q}><summary>{q}<ChevronDown size={16} /></summary><p>{["Products section खोलें और Add Product पर क्लिक करके details भरें।", "Orders section में order के सामने View पर क्लिक करें और status चुनें।", "Tools section में Coupon Management form भरकर Create Coupon दबाएँ।", "Manage Users section में user के सामने role dropdown से role चुनें।"][i]}</p></details>)}
      </section>
      <section className="ad-panel ad-support-card"><div className="ad-help-icon"><MessageCircle size={26} /></div><h3>Need more help?</h3><p>किसी समस्या के लिए support team से संपर्क करें।</p><strong>support@aghanya.com</strong><strong>+91 98765 43210</strong><button className="ad-primary-button" onClick={() => showNotice("Support request demo में दर्ज हुई।")}>Contact Support</button></section>
    </div>
  );

  const renderPage = () => {
    switch (activePage) {
      case "Home": return renderHome();
      case "Overview": return renderOverview();
      case "Orders": return renderOrders();
      case "Products": return renderProducts();
      case "Chat": return renderChat();
      case "Tools": return renderTools();
      case "Settings": return renderSettings();
      case "Manage Users": return renderUsers();
      case "Help": return renderHelp();
      default: return renderHome();
    }
  };

  return (
    <div className="ad-dashboard">
      {sidebarOpen && <button className="ad-mobile-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close menu" />}
      <aside className={`ad-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="ad-brand">
          <div className="ad-brand-mark">अ</div>
          <div><strong>अघन्या श्री</strong><span>ADMIN PANEL</span></div>
          <button className="ad-mobile-close" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <div className="ad-side-label">MAIN MENU</div>
        <nav className="ad-nav">
          {navigation.map(item => {
            const Icon = item.icon;
            return <button key={item.label} className={`ad-nav-item ${activePage === item.label ? "active" : ""}`} onClick={() => { setActivePage(item.label); setSearch(""); setSidebarOpen(false); }}><Icon size={19} /><span>{item.label}</span>{activePage === item.label && <span className="ad-nav-active-dot" />}</button>;
          })}
        </nav>
        <div className="ad-sidebar-bottom">
          <div className="ad-admin-profile"><div className="ad-avatar admin-avatar">A</div><div><strong>Admin User</strong><small>Super Admin</small></div><MoreHorizontal size={19} /></div>
          <button className="ad-logout-button" onClick={() => showNotice("Demo mode में logout उपलब्ध नहीं है।")}><LogOut size={17} /> Logout</button>
        </div>
      </aside>

      <main className="ad-main">
        <header className="ad-topbar">
          <div className="ad-topbar-left"><button className="ad-menu-button" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button><div><span className="ad-breadcrumb">Admin Panel</span><ChevronRight size={14} /><strong>{pageTitle}</strong></div></div>
          <div className="ad-topbar-right">
            <label className="ad-global-search"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search here..." /><kbd>⌘ K</kbd></label>
            <button className="ad-notification-button" onClick={() => showNotice("आपके पास कोई नई notification नहीं है।")}><Bell size={19} /><i /></button>
            <div className="ad-top-admin"><div className="ad-avatar admin-avatar">A</div><div><strong>Admin</strong><small>Administrator</small></div><ChevronDown size={15} /></div>
          </div>
        </header>
        <div className="ad-content">
          <div className="ad-page-heading"><div><h1>{pageTitle}</h1><p>अघन्या श्री गौ उत्पाद केंद्र / {pageTitle}</p></div></div>
          {renderPage()}
          <footer className="ad-footer">© 2026 अघन्या श्री गौ उत्पाद केंद्र. All rights reserved.</footer>
        </div>
      </main>

      {notification && <div className="ad-toast"><CheckCircle2 size={18} />{notification}</div>}

      {productModal && <div className="ad-modal-backdrop" onClick={() => setProductModal(false)}>
        <div className="ad-modal" onClick={e => e.stopPropagation()}>
          <div className="ad-modal-heading"><div><h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3><p>Product की जानकारी भरें</p></div><button className="ad-icon-button" onClick={() => setProductModal(false)}><X size={20} /></button></div>
          <form className="ad-product-form" onSubmit={saveProduct}>
            <label>Product Name (Hindi)<input value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} placeholder="जैसे गौ अर्क" required /></label>
            <label>Product Name (English)<input value={productForm.english} onChange={e => setProductForm({ ...productForm, english: e.target.value })} placeholder="e.g. Cow Ark" /></label>
            <label>Category<select value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })}><option>गौ उत्पाद</option><option>स्किन केयर</option><option>खाद्य उत्पाद</option><option>पूजा सामग्री</option><option>अन्य</option></select></label>
            <div className="ad-form-two"><label>Price (₹)<input type="number" min="0" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} required /></label><label>MRP (₹)<input type="number" min="0" value={productForm.mrp} onChange={e => setProductForm({ ...productForm, mrp: e.target.value })} /></label></div>
            <div className="ad-form-two"><label>Stock<input type="number" min="0" value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })} /></label><label>Status<select value={productForm.status} onChange={e => setProductForm({ ...productForm, status: e.target.value })}><option>Active</option><option>Inactive</option></select></label></div>
            <div className="ad-modal-actions"><button type="button" className="ad-outline-button" onClick={() => setProductModal(false)}>Cancel</button><button type="submit" className="ad-primary-button"><Save size={16} /> {editingProduct ? "Update Product" : "Save Product"}</button></div>
          </form>
        </div>
      </div>}

      {selectedOrder && <div className="ad-modal-backdrop" onClick={() => setSelectedOrder(null)}>
        <div className="ad-modal ad-order-modal" onClick={e => e.stopPropagation()}>
          <div className="ad-modal-heading"><div><h3>Order Details</h3><p>Order #{selectedOrder.id}</p></div><button className="ad-icon-button" onClick={() => setSelectedOrder(null)}><X size={20} /></button></div>
          <div className="ad-order-detail-list"><div><span>Customer</span><strong>{selectedOrder.customer}</strong></div><div><span>Order Date</span><strong>{selectedOrder.date}</strong></div><div><span>Amount</span><strong>₹{selectedOrder.amount}</strong></div><div><span>Payment</span><StatusBadge value={selectedOrder.payment} /></div></div>
          <label className="ad-status-label">Update Order Status<select value={selectedOrder.status} onChange={e => updateOrderStatus(selectedOrder.id, e.target.value)}><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></label>
          <button className="ad-outline-button ad-full-button" onClick={() => setSelectedOrder(null)}>Close</button>
        </div>
      </div>}
    </div>
  );
}
