import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Routes, Route, Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, UserRound, Heart, ArrowRight, Leaf, ShieldCheck, Truck, Phone, MapPin, Instagram, Facebook, Plus, Minus, Trash2, Star, ChevronRight, PackageCheck, LogOut } from "lucide-react";
import api from "./api";
import "./styles.css";
import AdminDashboard from "./AdminDashboard";


const CartContext = createContext( null );

const AuthContext = createContext( null );

const useCart = () => useContext( CartContext );

const useAuth = () => useContext( AuthContext );

const fallbackProducts = [
    {    _id: "p1", name: "Cow Dung Cakes",
         nameHi: "गोबर के कंडे", price: 50, category: "Gau Pooja",
         description: "Traditional, eco-friendly fuel for havan and daily rituals.",
         image: "https://thumbs.dreamstime.com/b/cow-dung-cakes-gobar-upla-indian-rituals-die-hawan-buffalo-200364916.jpg", 
         featured: true
    },
    { _id: "p2", name: "Dhoop Batti", 
        nameHi: "धूपबत्ती", price: 80, category: "Pooja Essentials",
         description: "Natural dhoop for a peaceful and fragrant home.", 
         image: "https://5.imimg.com/data5/SELLER/Default/2023/10/351270421/DM/FU/WJ/61745804/gomay-dhoop-batti-500x500.png", 
         featured: true 
    },
    { _id: "p3", name: "Agarbatti",
         nameHi: "अगरबत्ती", price: 60, category: "Pooja Essentials", description: "A gentle fragrance for your daily prayer routine.", image: "https://shouryakriti.com/images/products/agarbatti-hero.jpg", featured: true },
    { _id: "p4", name: "Mosquito Agarbatti", nameHi: "मच्छर अगरबत्ती", price: 90, category: "Pooja Essentials", description: "A traditional herbal-style mosquito incense product.", image: "https://tiimg.tistatic.com/fp/1/006/523/mosquito-agarbatti-incense-sticks-109.jpg" },
    { _id: "p5", name: "Organic Manure", nameHi: "जैविक खाद", price: 120, category: "Organic Farming", description: "Cow-dung based organic manure for gardens and plants.", image: "https://5.imimg.com/data5/SELLER/Default/2025/9/542555423/ZD/IX/RD/119659706/organic-jaivik-khad.jpg" },
    { _id: "p6", name: "Gomutra Ark", nameHi: "गोमूत्र अर्क", price: 150, category: "Gau Products", description: "Traditional distillate product. Use only as directed on the label.", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900" },
    { _id: "p7", name: "Natural Cleaner", nameHi: "प्राकृतिक क्लीनर", price: 110, category: "Home Care", description: "A home-cleaning product inspired by traditional ingredients.", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900" },
    { _id: "p8", name: "Pooja Samagri Kit", nameHi: "पूजा सामग्री किट", price: 200, category: "Pooja Essentials", description: "A convenient kit for everyday religious rituals.", image: "https://m.media-amazon.com/images/I/71fCKnrhJAL.jpg" }
];

function App() {

    const [ cart, setCart ] = useState( () => JSON.parse( localStorage.getItem( "aghanya_cart" ) || "[]" ) );

    const [ user, setUser ] = useState( () => JSON.parse( localStorage.getItem( "aghanya_user" ) || "null" ) );
    useEffect( () => localStorage.setItem( "aghanya_cart", JSON.stringify( cart ) ), [ cart ] );

    const add = ( product, qty = 1 ) => setCart( old => {
        const found = old.find( i => i._id === product._id ); return found ? old.map( i => i._id === product._id ? { ...i, qty: i.qty + qty } : i ) : [ ...old, { ...product, qty } ]
    } );

    const change = ( id, qty ) => setCart( old => qty <= 0 ? old.filter( i => i._id !== id ) : old.map( i => i._id === id ? { ...i, qty } : i ) );

    const logout = () => {
        localStorage.removeItem( "aghanya_token" ); localStorage.removeItem( "aghanya_user" ); setUser( null )
    };

    const auth = { user, setUser, logout };

    const cartValue = { cart, add, change, count: cart.reduce( ( s, i ) => s + i.qty, 0 ), total: cart.reduce( ( s, i ) => s + i.price * i.qty, 0 ) };
    return <AuthContext.Provider value={auth}>
        <CartContext.Provider value={cartValue}>
            <Header />
            <main>
                <Routes>

                    <Route path="/" element={
                        <Home />} />
                    <Route path="/products" element={
                        <Products />} />
                    <Route path="/products/:id" element={
                        <ProductDetail />} />

                    <Route path="/cart" element={
                        <Cart />} />
                    <Route path="/checkout" element={
                        <Checkout />} />
                    <Route path="/login" element={
                        <AuthPage mode="login" />} />
                    <Route path="/signup" element={
                        <AuthPage mode="signup" />} />

                    <Route path="/about" element={
                        <About />} />
                    <Route path="/contact" element={
                        <Contact />} />
                    <Route path="/account" element={
                        <Account />} />
                    <Route path="/admin" element={<AdminDashboard />} />

                    <Route path="*" element={
                        <NotFound />} />

                </Routes>
            </main>
            <Footer />
        </CartContext.Provider>
    </AuthContext.Provider>

}

function Header() {

    const { count } = useCart();
    const { user, logout } = useAuth();
    const [ open, setOpen ] = useState( false );
    return <>
        <div className="top-strip">🌿 प्राकृतिक • स्वदेशी • पर्यावरण के अनुकूल उत्पाद
            <span> | ग्राम केवड़िया, इंदौर (म.प्र.)
            </span>
        </div>
        <header className="header">
            <Link to="/" className="brand">
                <span className="brand-mark">ॐ
                </span>
                <span>
                    <b>अघन्या श्री
                    </b>
                    <small>गौ उत्पाद केंद्र
                    </small>
                </span>
            </Link>
            <nav className={open ? "nav open" : "nav"}>
                <NavLink to="/" onClick={() => setOpen( false )}>Home
                </NavLink>
                <NavLink to="/products" onClick={() => setOpen( false )}>Products
                </NavLink>
                <NavLink to="/about" onClick={() => setOpen( false )}>About Us
                </NavLink>
                <NavLink to="/contact" onClick={() => setOpen( false )}>Contact
                </NavLink>{user?.role === "admin" &&
                    <NavLink to="/admin" onClick={() => setOpen( false )}>Admin
                    </NavLink>}
            </nav>
            <div className="header-actions">
                <Link className="icon-link account-link" to={user ? "/account" : "/login"} title="Account">
                    <UserRound size={19} />
                    <span>{user ? user.name.split( " " )[ 0 ] : "Login"}
                    </span>
                </Link>
                <Link className="cart-link" to="/cart">
                    <ShoppingBag size={19} />
                    <span>Cart
                    </span>
                    <b>{count}
                    </b>
                </Link>
                <button className="menu-toggle" onClick={() => setOpen( !open )} aria-label="Toggle menu">{open ?
                    <X /> :
                    <Menu />}
                </button>
            </div>
        </header></>

}

function Footer() {
    return <footer className="footer">
        <div className="footer-main">
            <div>
                <Link to="/" className="brand footer-brand">
                    <span className="brand-mark">ॐ
                    </span>
                    <span>
                        <b>अघन्या श्री
                        </b>
                        <small>गौ उत्पाद केंद्र
                        </small>
                    </span>
                </Link>
                <p>प्राकृतिक और स्वदेशी गौ-आधारित उत्पादों के माध्यम से स्वस्थ जीवन और आत्मनिर्भरता की ओर एक कदम।
                </p>
            </div>
            <div>
                <h4>Quick Links
                </h4>
                <Link to="/products">सभी उत्पाद
                </Link>
                <Link to="/about">हमारे बारे में
                </Link>
                <Link to="/contact">संपर्क करें
                </Link>
                <Link to="/account">मेरा अकाउंट
                </Link>
            </div>
            <div>
                <h4>Contact Us
                </h4>
                <p>
                    <MapPin size={15} /> ग्राम केवड़िया, इंदौर (म.प्र.)
                </p>
                <p>
                    <Phone size={15} /> +91 9575135007
                </p>
                <a href="https://wa.me/919575135007" target="_blank" rel="noreferrer">WhatsApp पर बात करें ↗
                </a>
            </div>
        </div>
        <div className="footer-bottom">
            <span>© {new Date().getFullYear()} अघन्या श्री गौ उत्पाद केंद्र
            </span>
            <span>Made with care for a greener tomorrow ✦
            </span>
        </div>
    </footer>
}

function SectionTitle( { eyebrow, title, desc } ) {
    return <div className="section-title">
        <span>{eyebrow}
        </span>
        <h2>{title}
        </h2>{desc &&
            <p>{desc}
            </p>}
    </div>
}

function ProductCard({ product }) {
    const { add } = useCart();
    const hasRating =
        Number.isFinite(Number(product.rating)) &&
        Number(product.rating) > 0;

    return (
        <article className="product-card">
            <Link
                to={`/products/${product._id}`}
                className="product-image product-card-image-frame"
            >
                <img
                    className="product-card-image"
                    src={product.image}
                    alt={product.nameHi || product.name}
                    loading="lazy"
                />

                
            </Link>

            <div className="product-info">
                <span className="product-category">
                    {product.category}
                </span>

                <Link
                    to={`/products/${product._id}`}
                    className="product-title-link"
                >
                    <h3>{product.nameHi || product.name}</h3>
                    <p>{product.name}</p>
                </Link>

                {hasRating && (
                    <div className="product-rating">
                        <Star size={13} fill="currentColor" />
                        {Number(product.rating).toFixed(1)}
                        {Number(product.reviewCount) > 0 && (
                            <span>({product.reviewCount} reviews)</span>
                        )}
                    </div>
                )}

                <div className="product-bottom">
                    <b>₹{product.price}</b>
                    <button
                        className="add-btn"
                        onClick={() => add(product)}
                    >
                        <Plus size={15} /> Add
                    </button>
                </div>
            </div>
        </article>
    );
}




function Home() {
    const [products, setProducts] = useState(fallbackProducts);
    const [currentSlide, setCurrentSlide] = useState(0);

    const cowImages = [
        "https://t3.ftcdn.net/jpg/22/23/92/76/360_F_2223927699_zdE1TrxDHtcEc5of9NxDKsFcrhTs8XZV.jpg",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRISzei0Fk1iaNPzSUMDkSXphpRsYi73RHqjrX3CG-MYg&s=10",
        "https://gowardhangaushala.com/media/gallery/cow.webp",
        "https://i.pinimg.com/originals/db/e8/e9/dbe8e921903204dde45e0247787dc923.png?nii=t"
    ];

    useEffect(() => {
        api.get("/products")
            .then(r => setProducts(r.data))
            .catch(() => {});
    }, []);

    useEffect(() => {
        const sliderTimer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % cowImages.length);
        }, 3000);

        return () => clearInterval(sliderTimer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide(prev => (prev + 1) % cowImages.length);
    };

    return <>
        <section className="hero">
            <div className="hero-copy">
                <span className="eyebrow">
                    <Leaf size={15} /> शुद्धता • परंपरा • विश्वास
                </span>

                <h1>
                    प्रकृति से जुड़ें,
                    <br />
                    <em>स्वदेशी अपनाएं।</em>
                </h1>

                <p>
                    अघन्या श्री गौ उत्पाद केंद्र में आपका स्वागत है।
                    गौ-आधारित प्राकृतिक उत्पादों के साथ अपने घर और
                    जीवन में परंपरा की खुशबू लाएं।
                </p>

                <div className="hero-buttons">
                    <Link className="btn btn-gold" to="/products">
                        अभी खरीदें
                        <ArrowRight size={17} />
                    </Link>

                    <Link className="btn btn-outline" to="/about">
                        हमारे बारे में
                    </Link>
                </div>

                <div className="hero-proof">
                    <span>
                        <ShieldCheck /> भरोसेमंद उत्पाद
                    </span>
                    <span>
                        <Leaf /> प्रकृति के अनुकूल
                    </span>
                </div>
            </div>

            
<div className="hero-visual">
    <div className="hero-photo cow-slider-container">
        <img
            key={currentSlide}
            src={cowImages[currentSlide]}
            alt="गौशाला"
            className="cow-slider-image"
            onClick={nextSlide}
            title="अगली तस्वीर देखने के लिए क्लिक करें"
        />
    </div>
</div>

        </section>

        <section className="trust-row">
            <div>
                <Leaf />
                <b>प्राकृतिक सोच</b>
                <small>धरती के अनुकूल विकल्प</small>
            </div>

            <div>
                <ShieldCheck />
                <b>गुणवत्ता का ध्यान</b>
                <small>चयनित उत्पाद</small>
            </div>

            <div>
                <Truck />
                <b>आसान ऑर्डर</b>
                <small>घर बैठे खरीदारी</small>
            </div>

            <div>
                <Heart />
                <b>गौ सेवा का संकल्प</b>
                <small>सेवा और संवेदना</small>
            </div>
        </section>

        <section className="section home-popular-products">
            <SectionTitle
                eyebrow="हमारे लोकप्रिय उत्पाद"
                title="परंपरा से बने, आपके लिए"
                desc="दैनिक पूजा, घर और बागवानी के लिए उपयोगी गौ-आधारित उत्पाद।"
            />

            <div className="product-grid">
                {products.slice(0, 4).map(p =>
                    <ProductCard key={p._id} product={p} />
                )}
            </div>

            <div className="center">
                <Link className="btn btn-maroon" to="/products">
                    सभी उत्पाद देखें
                    <ArrowRight size={17} />
                </Link>
            </div>
        </section>

        <section className="about-band">
            <div className="about-image">
                <img
                    src="https://img.magnific.com/premium-psd/cow-calf-with-traditional-ornaments-illustration_895449-1982.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="गाय"
                />
            </div>

            <div>
                <span className="eyebrow">हमारी पहचान</span>
                <h2>गौ सेवा और स्वदेशी उत्पादों का संगम</h2>
                <p>
                    अघन्या श्री गौ उत्पाद केंद्र का उद्देश्य गौ-आधारित
                    उपयोगी उत्पादों को लोगों तक पहुंचाना और गौ सेवा
                    के प्रति जागरूकता बढ़ाना है। हम परंपरा, स्वच्छता
                    और प्रकृति के सम्मान को साथ लेकर चलते हैं।
                </p>
                <Link className="text-link" to="/about">
                    हमारी कहानी पढ़ें
                    <ArrowRight size={16} />
                </Link>
            </div>
        </section>

        <section className="section categories-section">
            <SectionTitle
                eyebrow="अपनी जरूरत चुनें"
                title="उत्पाद श्रेणियां"
            />

            <div className="category-grid">
                {[
                    ["🪔", "Pooja Essentials", "पूजा सामग्री"],
                    ["🌱", "Organic Farming", "जैविक खेती"],
                    ["🐄", "Gau Products", "गौ उत्पाद"],
                    ["🏡", "Home Care", "घरेलू उपयोग"]
                ].map(c => (
                    <Link
                        to={`/products?category=${encodeURIComponent(c[1])}`}
                        className="category-tile"
                        key={c[1]}
                    >
                        <span>{c[0]}</span>
                        <b>{c[2]}</b>
                        <small>{c[1]}</small>
                        <ChevronRight />
                    </Link>
                ))}
            </div>
        </section>
    </>;
}


function Products() {
    const [ products, setProducts ] = useState( fallbackProducts );
    const [ search, setSearch ] = useState( "" );
    const [ category, setCategory ] = useState( "All" );
    const [ sort, setSort ] = useState( "featured" );
    const [ loading, setLoading ] = useState( false ); useEffect( () => {
        const params = new URLSearchParams( location.search ); if ( params.get( "category" ) ) setCategory( params.get( "category" ) )
    }, [] ); useEffect( () => {
        setLoading( true ); api.get( "/products", { params: { search, category, sort } } ).then( r => setProducts( r.data ) ).catch( () => setProducts( fallbackProducts.filter( p => ( category === "All" || p.category === category ) && ( `${p.name} ${p.nameHi}`.toLowerCase().includes( search.toLowerCase() ) ) ) ) ).finally( () => setLoading( false ) )
    }, [ search, category, sort ] );
    const cats = [ "All", "Gau Pooja", "Pooja Essentials", "Organic Farming", "Gau Products", "Home Care" ]; return <div className="page-wrap">
        <div className="page-heading">
            <span className="eyebrow">अघन्या श्री संग्रह
            </span>
            <h1>हमारे
                <em>उत्पाद
                </em>
            </h1>
            <p>प्राकृतिक जीवनशैली के लिए उपयोगी और पारंपरिक उत्पाद।
            </p>
        </div>
        <div className="shop-toolbar">
            <label className="search-box">
                <Search />
                <input value={search} onChange={e => setSearch( e.target.value )} placeholder="उत्पाद खोजें..." />
            </label>
            <select value={category} onChange={e => setCategory( e.target.value )}>{cats.map( c =>
                <option key={c}>{c}
                </option> )}
            </select>
            <select value={sort} onChange={e => setSort( e.target.value )}>
                <option value="featured">Featured
                </option>
                <option value="low">Price: Low to High
                </option>
                <option value="high">Price: High to Low
                </option>
            </select>
        </div>
        <div className="shop-layout">
            <aside className="filter-panel">
                <h3>श्रेणियां
                </h3>{cats.map( c =>
                    <button className={category === c ? "active" : ""} key={c} onClick={() => setCategory( c )}>{c === "All" ? "सभी उत्पाद" : c}
                        <ChevronRight size={15} />
                    </button> )}
            </aside>
            <div className="shop-results">
                <div className="results-top">
                    <span>{products.length} उत्पाद मिले
                    </span>
                    <span>सभी कीमतें भारतीय रुपये में
                    </span>
                </div>{loading ?
                    <p>उत्पाद लोड हो रहे हैं...
                    </p> : products.length ?
                        <div className="product-grid">{products.map( p =>
                            <ProductCard key={p._id} product={p} /> )}
                        </div> :
                        <div className="empty-state">
                            <ShoppingBag />
                            <h3>कोई उत्पाद नहीं मिला
                            </h3>
                            <p>दूसरा नाम या श्रेणी खोजकर देखें।
                            </p>
                        </div>}
            </div>
        </div>
    </div>
}

function ProductDetail() {
    const { id } = useParams();
    const [ p, setP ] = useState(null);
    const [ quantity, setQuantity ] = useState(1);
    const [ selectedImage, setSelectedImage ] = useState("");
    const { add } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        setP(null);
        setQuantity(1);
        api.get(`/products/${id}`)
            .then(r => setP(r.data))
            .catch(() => setP(fallbackProducts.find(x => x._id === id) || null));
    }, [id]);

    useEffect(() => {
        if (p) setSelectedImage(p.image || (Array.isArray(p.images) ? p.images[0] : ""));
    }, [p]);

    if (!p) return <div className="page-wrap"><div className="empty-state"><ShoppingBag /><h2>उत्पाद लोड हो रहा है...</h2><Link className="text-link" to="/products">सभी उत्पाद देखें</Link></div></div>;

    const images = [...new Set([p.image, ...(Array.isArray(p.images) ? p.images : [])].filter(Boolean))];
    const hasRating = Number.isFinite(Number(p.rating)) && Number(p.rating) > 0;
    const addToCart = () => add(p, quantity);
    const buyNow = () => {
        add(p, quantity);
        navigate("/checkout");
    };

    return <div className="page-wrap product-detail-page">
        <div className="detail-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/products">Products</Link><ChevronRight size={14} /><span>{p.nameHi || p.name}</span></div>
        <div className="detail-layout">
            <div className="detail-gallery">
                <div className="detail-image">
                    {selectedImage ? <img src={selectedImage} alt={p.nameHi || p.name} /> : <div className="detail-no-image">Image not available</div>}
                </div>
                {images.length > 1 && <div className="detail-thumbnails">{images.map((image, index) => <button key={`${image}-${index}`} className={selectedImage === image ? "active" : ""} onClick={() => setSelectedImage(image)} aria-label={`Show product image ${index + 1}`}><img src={image} alt={`${p.name} ${index + 1}`} /></button>)}</div>}
            </div>
            <div className="detail-copy">
                <span className="product-category">{p.category}</span>
                <h1>{p.nameHi || p.name}</h1>
                <h3>{p.name}</h3>
                {hasRating ? <div className="rating"><Star fill="currentColor" size={16} /><b>{Number(p.rating).toFixed(1)} / 5</b><span>{Number(p.reviewCount) > 0 ? `${p.reviewCount} customer reviews` : "Customer rating"}</span></div> : <div className="rating rating-empty">अभी इस उत्पाद की कोई customer rating उपलब्ध नहीं है।</div>}
                <div className="detail-price">₹{p.price}</div>
                <p className="detail-description">{p.description || "इस उत्पाद की अधिक जानकारी जल्द उपलब्ध होगी।"}</p>
                <div className="detail-stock"><span className="stock-dot" /> ऑर्डर के लिए उपलब्धता की पुष्टि checkout के समय होगी।</div>
                <div className="detail-quantity"><b>Quantity</b><div className="qty-control"><button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={15} /></button><b>{quantity}</b><button onClick={() => setQuantity(q => q + 1)} aria-label="Increase quantity"><Plus size={15} /></button></div></div>
                <div className="detail-actions"><button className="btn btn-outline-dark" onClick={addToCart}><ShoppingBag size={18} /> Add to Cart</button><button className="btn btn-maroon" onClick={buyNow}>Buy Now <ArrowRight size={17} /></button></div>
                <div className="detail-perks"><span><ShieldCheck /> Carefully prepared</span><span><PackageCheck /> Easy ordering</span><span><Truck /> Delivery details at checkout</span></div>
                <p className="muted-note">Product rating and reviews are shown only when provided by the store. Final availability and delivery details are confirmed during order processing.</p>
            </div>
        </div>
        <section className="detail-extra"><h2>Product Description</h2><p>{p.description || "इस उत्पाद की अधिक जानकारी जल्द उपलब्ध होगी।"}</p><h3>Product information</h3><div><span>Product</span><b>{p.name}</b></div><div><span>Category</span><b>{p.category || "—"}</b></div><div><span>Price</span><b>₹{p.price}</b></div></section>
    </div>
}

function Cart() {
    const { cart, change, total } = useCart(); return <div className="page-wrap">
        <div className="page-heading compact">
            <span className="eyebrow">आपकी पसंद
            </span>
            <h1>Shopping
                <em>Cart
                </em>
            </h1>
        </div>{!cart.length ?
            <div className="empty-state">
                <ShoppingBag />
                <h2>आपका cart खाली है
                </h2>
                <p>अपने पसंदीदा उत्पाद जोड़ना शुरू करें।
                </p>
                <Link className="btn btn-maroon" to="/products">उत्पाद देखें
                </Link>
            </div> :
            <div className="cart-layout">
                <div className="cart-items">{cart.map( i =>
                    <div className="cart-item" key={i._id}>
                        <img src={i.image} alt={i.name} />
                        <div className="cart-item-info">
                            <b>{i.nameHi || i.name}
                            </b>
                            <small>{i.name}
                            </small>
                            <strong>₹{i.price}
                            </strong>
                        </div>
                        <div className="qty-control">
                            <button onClick={() => change( i._id, i.qty - 1 )}>
                                <Minus size={14} />
                            </button>
                            <b>{i.qty}
                            </b>
                            <button onClick={() => change( i._id, i.qty + 1 )}>
                                <Plus size={14} />
                            </button>
                        </div>
                        <button className="remove-btn" onClick={() => change( i._id, 0 )}>
                            <Trash2 size={17} />
                        </button>
                    </div> )}
                </div>
                <aside className="summary-card">
                    <h3>Order Summary
                    </h3>
                    <div>
                        <span>Subtotal
                        </span>
                        <b>₹{total}
                        </b>
                    </div>
                    <div>
                        <span>Delivery
                        </span>
                        <b>Checkout पर तय होगा
                        </b>
                    </div>
                    <hr />
                    <div className="summary-total">
                        <span>Total
                        </span>
                        <b>₹{total}
                        </b>
                    </div>
                    <Link className="btn btn-maroon full" to="/checkout">Checkout
                        <ArrowRight size={17} />
                    </Link>
                    <Link className="continue-link" to="/products">खरीदारी जारी रखें
                    </Link>
                </aside>
            </div>}
    </div>
}

function AuthPage( { mode } ) {
    const signup = mode === "signup";
    const [ form, setForm ] = useState( { name: "", email: "", password: "" } );
    const [ error, setError ] = useState( "" );
    const [ busy, setBusy ] = useState( false );
    const { setUser } = useAuth();
    const nav = useNavigate();
    const submit = async e => {
        e.preventDefault(); setError( "" ); setBusy( true ); try {
            const { data } = await api.post( `/auth/${signup ? "signup" : "login"}`, form ); localStorage.setItem( "aghanya_token", data.token ); localStorage.setItem( "aghanya_user", JSON.stringify( data.user ) ); setUser( data.user ); nav( "/account" )
        } catch ( err ) {
            setError( err.response?.data?.message || "Server se connect nahi ho paya. Backend check karein." )
        } finally {
            setBusy( false )
        }
    }; return <div className="auth-shell">
        <div className="auth-art">
            <span className="brand-mark">ॐ
            </span>
            <h2>अघन्या श्री
            </h2>
            <p>गौ सेवा • स्वदेशी उत्पाद • प्रकृति का सम्मान
            </p>
            <div className="auth-art-circle">शुद्धता
                <br />और विश्वास
            </div>
        </div>
        <form className="auth-card" onSubmit={submit}>
            <span className="eyebrow">{signup ? "नया सफर शुरू करें" : "वापसी पर स्वागत है"}
            </span>
            <h1>{signup ? "Create Account" : "Welcome Back"}
            </h1>
            <p>{signup ? "अपना अकाउंट बनाएं और हमारे उत्पादों से जुड़ें।" : "अपने अकाउंट में लॉगिन करें।"}
            </p>{error &&
                <div className="form-error">{error}
                </div>}{signup &&
                    <label>पूरा नाम
                        <input required value={form.name} onChange={e => setForm( { ...form, name: e.target.value } )} placeholder="आपका नाम" />
                    </label>}
            <label>Email Address
                <input required type="email" value={form.email} onChange={e => setForm( { ...form, email: e.target.value } )} placeholder="name@example.com" />
            </label>
            <label>Password
                <input required minLength="8" type="password" value={form.password} onChange={e => setForm( { ...form, password: e.target.value } )} placeholder="कम से कम 8 characters" />
            </label>
            <button className="btn btn-maroon full" disabled={busy}>{busy ? "Please wait..." : signup ? "Sign Up" : "Login"}
                <ArrowRight size={17} />
            </button>
            <div className="auth-switch">{signup ? "पहले से अकाउंट है?" : "नया अकाउंट बनाना है?"}
                <Link to={signup ? "/login" : "/signup"}>{signup ? "Login करें" : "Sign Up करें"}
                </Link>
            </div>
        </form>
    </div>
}

function Checkout() {
    const { cart, total } = useCart();
    const { user } = useAuth();
    const nav = useNavigate();
    const [ form, setForm ] = useState( { name: user?.name || "", phone: "", line1: "", city: "Indore", state: "Madhya Pradesh", pincode: "" } );
    const [ error, setError ] = useState( "" );
    const [ busy, setBusy ] = useState( false ); if ( !cart.length ) return <div className="page-wrap empty-state">
        <h2>Cart खाली है
        </h2>
        <Link className="btn btn-maroon" to="/products">Shop Now
        </Link>
    </div>; if ( !user ) return <div className="page-wrap empty-state">
        <h2>Checkout के लिए login करें
        </h2>
        <Link className="btn btn-maroon" to="/login">Login
        </Link>
    </div>;
    const submit = async e => {
        e.preventDefault(); setBusy( true ); setError( "" ); try {
            const { data } = await api.post( "/orders", { items: cart.map( i => ( { productId: i._id, quantity: i.qty } ) ), address: form } ); localStorage.setItem( "aghanya_last_order", JSON.stringify( data ) ); localStorage.setItem( "aghanya_cart", "[]" ); window.location.href = "/account?ordered=1"
        } catch ( err ) {
            setError( err.response?.data?.message || "Order place nahi ho paya. Backend connection check karein." )
        } finally {
            setBusy( false )
        }
    }; return <div className="page-wrap">
        <div className="page-heading compact">
            <span className="eyebrow">Almost there
            </span>
            <h1>Delivery
                <em>Details
                </em>
            </h1>
        </div>
        <div className="cart-layout">
            <form className="checkout-form" onSubmit={submit}>
                <h3>Delivery Address
                </h3>{error &&
                    <div className="form-error">{error}
                    </div>}{[ [ "name", "Full name" ], [ "phone", "Phone number" ], [ "line1", "House no., street and area" ], [ "city", "City" ], [ "state", "State" ], [ "pincode", "PIN code" ] ].map( ( [ k, label ] ) =>
                        <label key={k}>{label}
                            <input required value={form[ k ]} onChange={e => setForm( { ...form, [ k ]: e.target.value } )} />
                        </label> )}
                <button className="btn btn-maroon" disabled={busy}>{busy ? "Placing order..." : "Place Order"}
                    <ArrowRight size={17} />
                </button>
            </form>
            <aside className="summary-card">
                <h3>Your Order
                </h3>{cart.map( i =>
                    <div key={i._id}>
                        <span>{i.name} × {i.qty}
                        </span>
                        <b>₹{i.price * i.qty}
                        </b>
                    </div> )}
                <hr />
                <div className="summary-total">
                    <span>Total
                    </span>
                    <b>₹{total}
                    </b>
                </div>
                <small>Payment method can be confirmed by the store. Online payment gateway is not connected in this starter.
                </small>
            </aside>
        </div>
    </div>
}

function About() {
    return <div className="page-wrap">
        <div className="page-heading">
            <span className="eyebrow">हमारी कहानी
            </span>
            <h1>सेवा, संस्कृति और
                <em>स्वदेशी
                </em>
            </h1>
            <p>अघन्या श्री गौ उत्पाद केंद्र — ग्राम केवड़िया, इंदौर (म.प्र.)
            </p>
        </div>
        <div className="about-page">
            <img src="https://img.magnific.com/premium-psd/cow-calf-with-traditional-ornaments-illustration_895449-1982.jpg?semt=ais_hybrid&w=740&q=80" />
            <div>
                <h2>गौ सेवा से जन सेवा तक
                </h2>
                <p>अघन्या श्री गौ उत्पाद केंद्र का उद्देश्य गौ-आधारित उपयोगी उत्पादों के माध्यम से लोगों को प्राकृतिक और स्वदेशी विकल्पों के उपयोग के लिए प्रेरित करना है। केंद्र स्थानीय स्तर पर उत्पादन को बढ़ावा देने और सरल, उपयोगी तथा पर्यावरण के अनुकूल विकल्प उपलब्ध कराने का प्रयास करता है।
                </p>
                <p>गौ सेवा केंद्र में उन गायों की देखभाल का संकल्प भी है जो दूध नहीं दे सकतीं। उनकी सुरक्षा, पोषण, स्वच्छता और सम्मानजनक देखभाल हमारे सेवा भाव का महत्वपूर्ण हिस्सा है।
                </p>
            </div>
        </div>
    </div>
}

function Contact() {
    const [ sent, setSent ] = useState( false ); return <div className="page-wrap">
        <div className="page-heading">
            <span className="eyebrow">हमसे जुड़ें
            </span>
            <h1>Contact
                <em>Us
                </em>
            </h1>
            <p>आपके सवालों और सुझावों का स्वागत है।
            </p>
        </div>
        <div className="contact-layout">
            <div className="contact-info">
                <h2>संपर्क विवरण
                </h2>
                <p>
                    <MapPin /> ग्राम केवड़िया, इंदौर (म.प्र.)
                </p>
                <p>
                    <Phone /> +91 9575135007
                </p>
                <p>
                    <ShoppingBag /> अघन्या श्री गौ उत्पाद केंद्र
                </p>
                <a className="btn btn-gold" href="https://wa.me/919575135007" target="_blank" rel="noreferrer">WhatsApp पर बात करें ↗
                </a>
            </div>
            <form className="checkout-form" onSubmit={e => {
                e.preventDefault(); setSent( true )
            }}>
                <h2>Send us a message
                </h2>{sent &&
                    <div className="success-msg">धन्यवाद! आपका संदेश तैयार है। कृपया WhatsApp या फोन से भेजें।
                    </div>}
                <label>आपका नाम
                    <input required placeholder="नाम" />
                </label>
                <label>Email
                    <input required type="email" placeholder="name@example.com" />
                </label>
                <label>Message
                    <textarea required rows="5" placeholder="अपना संदेश लिखें..." />
                </label>
                <button className="btn btn-maroon">संदेश भेजें
                    <ArrowRight size={17} />
                </button>
            </form>
        </div>
    </div>
}

function Account() {
    const { user, logout } = useAuth();
    const [ orders, setOrders ] = useState( [] );
    const nav = useNavigate(); useEffect( () => {
        if ( user ) api.get( "/orders/mine" ).then( r => setOrders( r.data ) ).catch( () => {
        } )
    }, [ user ] ); if ( !user ) return <div className="page-wrap empty-state">
        <h2>Please login to view your account
        </h2>
        <Link className="btn btn-maroon" to="/login">Login
        </Link>
    </div>; return <div className="page-wrap">
        <div className="account-head">
            <div>
                <span className="eyebrow">Your account
                </span>
                <h1>Namaste,
                    <em>{user.name}
                    </em>
                </h1>
                <p>{user.email}
                </p>
            </div>
            <button className="btn btn-outline-dark" onClick={() => {
                logout(); nav( "/" )
            }}>
                <LogOut size={16} /> Logout
            </button>
        </div>
        <h2 className="subheading">Your Orders
        </h2>{orders.length ? orders.map( o =>
            <div className="order-card" key={o._id}>
                <div>
                    <b>Order #{o._id.slice( -7 ).toUpperCase()}
                    </b>
                    <small>{new Date( o.createdAt ).toLocaleDateString()}
                    </small>
                </div>
                <span className="status-pill">{o.status}
                </span>
                <b>₹{o.total}
                </b>
            </div> ) :
            <div className="empty-state">
                <PackageCheck />
                <h3>अभी कोई ऑर्डर नहीं है
                </h3>
                <Link to="/products" className="text-link">खरीदारी शुरू करें
                    <ArrowRight size={15} />
                </Link>
            </div>}
    </div>
}

function Admin() {
    const { user } = useAuth();
    const [ stats, setStats ] = useState( null );
    const [ products, setProducts ] = useState( [] );
    const [ orders, setOrders ] = useState( [] );
    const [ error, setError ] = useState( "" ); useEffect( () => {
        if ( user?.role === "admin" ) {
            Promise.all( [ api.get( "/admin/stats" ), api.get( "/products" ), api.get( "/orders" ) ] ).then( ( [ s, p, o ] ) => {
                setStats( s.data ); setProducts( p.data ); setOrders( o.data )
            } ).catch( () => setError( "Admin data load nahi hua. Backend aur admin login check karein." ) )
        }
    }, [ user ] ); if ( user?.role !== "admin" ) return <div className="page-wrap empty-state">
        <h2>Admin access required
        </h2>
        <Link to="/login" className="btn btn-maroon">Admin Login
        </Link>
    </div>; return <div className="page-wrap">
        <div className="page-heading compact">
            <span className="eyebrow">Store management
            </span>
            <h1>Admin
                <em>Dashboard
                </em>
            </h1>
        </div>{error &&
            <div className="form-error">{error}
            </div>}
        <div className="stats-grid">{stats && [ [ "Products", stats.products ], [ "Orders", stats.orders ], [ "Customers", stats.users ], [ "Revenue", `₹${stats.revenue}` ] ].map( ( [ k, v ] ) =>
            <div className="stat-card" key={k}>
                <small>{k}
                </small>
                <b>{v}
                </b>
            </div> )}
        </div>
        <div className="admin-section">
            <h2>Products
            </h2>{products.map( p =>
                <div className="admin-row" key={p._id}>
                    <span>{p.nameHi || p.name}
                    </span>
                    <b>₹{p.price}
                    </b>
                    <span>{p.stock} in stock
                    </span>
                </div> )}
        </div>
        <div className="admin-section">
            <h2>Recent Orders
            </h2>{orders.map( o =>
                <div className="admin-row" key={o._id}>
                    <span>{o.user?.name || "Customer"}
                    </span>
                    <b>₹{o.total}
                    </b>
                    <span>{o.status}
                    </span>
                </div> )}
        </div>
        <p className="muted-note">Product create/edit/delete APIs are available. Connect an admin form to these APIs to manage the catalogue from the browser.
        </p>
    </div>
}

function NotFound() {
    return <div className="empty-state page-wrap">
        <h1>404
        </h1>
        <p>यह पेज नहीं मिला।
        </p>
        <Link className="btn btn-maroon" to="/">Home पर जाएं
        </Link>
    </div>
}

export default App;
