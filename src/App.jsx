import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, Plus, ShoppingBag, X } from 'lucide-react';

const products = [
  { name: 'Arc Table Lamp', type: 'Lighting', price: '$148', detail: 'Moss / ceramic', image: 'photo-1507473885765-e6ed057f782c', alt: 'Ceramic table lamp in a softly lit interior' },
  { name: 'Dune Throw', type: 'Textiles', price: '$96', detail: 'Rust / organic cotton', image: 'photo-1600210492486-724fe5c67fb0', alt: 'Natural textiles in a sunlit living room' },
  { name: 'Forma Vessel', type: 'Objects', price: '$64', detail: 'Chalk / hand-finished', image: 'photo-1578749556568-bc2c40e68b61', alt: 'Handmade sculptural ceramic vessel' },
  { name: 'Sol Side Table', type: 'Furniture', price: '$320', detail: 'Oak / solid wood', image: 'photo-1494438639946-1ebd1d20bf85', alt: 'Warm wood furniture and objects in a calm room' },
];
const filters = ['All pieces', 'Objects', 'Lighting', 'Textiles', 'Furniture'];
const findings = [
  ['01', 'The first screen had no clear next step', 'Promotional messages competed with products and left new visitors unsure where to begin.', 'Lead with one value proposition and a single, high-contrast shop action.', 'High'],
  ['02', 'Product cards hid useful details', 'Price, material, and color appeared inconsistently, making quick comparison harder.', 'Keep essential product information visible in consistent card anatomy.', 'High'],
  ['03', 'Navigation relied on broad labels', 'A crowded menu made categories difficult to scan, especially on narrow screens.', 'Reduce top-level choices and make the mobile menu tap-friendly.', 'Medium'],
];

function App() {
  const [category, setCategory] = useState('All pieces');
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProducts = category === 'All pieces' ? products : products.filter((item) => item.type === category);
  const closeMenu = () => setMenuOpen(false);
  const heroImage = 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85';

  return <>
    <div className="announcement">Thoughtful things, made to be lived with <span>Free shipping over $150</span></div>
    <header className="header">
      <a className="logo" href="#home" aria-label="Morrow home">morrow<span>.</span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        <a href="#shop" onClick={closeMenu}>Shop</a><a href="#story" onClick={closeMenu}>Our approach</a><a href="#notes" onClick={closeMenu}>Design notes</a>
      </nav>
      <button className="cart" type="button" aria-label={`Shopping bag, ${cart} items`}><ShoppingBag size={18} /><span>Bag</span><b>{cart}</b></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><p className="eyebrow"><i /> Home, at your own pace</p><h1>Make room<br />for <em>the good</em><br />everyday.</h1><p className="hero-desc">Considered objects for the rituals that make a place feel like yours. Made slowly, chosen to stay.</p><a className="button dark" href="#shop">Explore the collection <ArrowRight size={17} /></a><div className="hero-foot"><span>01 — 04</span><span>Objects with intention</span></div></div>
        <div className="hero-image"><img src={heroImage} alt="A considered living room with warm wood and natural light" /><span className="image-stamp">LIVE<br />A LITTLE<br />LIGHTER</span><div className="image-caption"><span>01</span> Soft forms, honest materials <ArrowUpRight size={15} /></div></div>
      </section>

      <div className="values"><span>Made for real life</span><i /> <span>Materials with a story</span><i /> <span>Keep what you love</span><small>A more considered home starts here</small></div>

      <section className="shop wrap" id="shop">
        <div className="section-head"><div><p className="eyebrow">A few good things</p><h2>Find your <em>everyday.</em></h2></div><a className="text-link" href="#story">How we choose <ArrowRight size={16} /></a></div>
        <div className="shop-tools"><div className="filters" aria-label="Filter products">{filters.map((name) => <button key={name} className={category === name ? 'filter active' : 'filter'} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>)}</div><span className="count">{visibleProducts.length} considered pieces</span></div>
        <div className="products">{visibleProducts.map((item, index) => <article className="product" key={item.name}><div className={`product-image tone-${index}`}><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=80`} alt={item.alt} loading="lazy" />{index === 0 && <span className="tag">Small batch</span>}<button className="add" aria-label={`Add ${item.name} to bag`} onClick={() => setCart((count) => count + 1)}><Plus size={19} /></button></div><div className="product-info"><div><h3>{item.name}</h3><p>{item.detail}</p></div><span>{item.price}</span></div></article>)}</div>
        <div className="shop-bottom"><span>Small runs. Thoughtful materials. Nothing extra.</span><a className="text-link" href="#shop">Shop all pieces <ArrowRight size={16} /></a></div>
      </section>

      <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Natural materials and warm light in a welcoming home" loading="lazy" /><span>Made to settle in</span></div><div className="story-copy"><p className="eyebrow">A little less, a little better</p><h2>Good design<br />makes space<br />for <em>living.</em></h2><p>We look for pieces that earn their place: honest materials, useful forms, and details that get better with time. No rush to fill a room. Just the right things, when you find them.</p><a className="text-link" href="#notes">Get to know Morrow <ArrowUpRight size={16} /></a></div></section>

      <section className="case wrap" id="notes"><div className="case-copy"><p className="eyebrow">Behind the redesign <span className="case-label">Case study · 2026</span></p><h2>A calmer path<br />from browse to <em>belonging.</em></h2><p>This concept redesign uses a heuristic review to make a fictional homewares store easier to scan, compare, and shop across screen sizes.</p><a className="text-link" href="#evaluation">See the evaluation <ArrowDown size={16} /></a></div><aside className="case-stat"><span>01 / 03</span><strong>Clarity<br />before novelty.</strong><p>Give every section one job, then make the next step obvious.</p></aside></section>

      <section className="evaluation wrap" id="evaluation"><div className="section-head"><div><p className="eyebrow">01 — Heuristic evaluation</p><h2>Friction, <em>found.</em></h2></div><p className="summary">A focused review surfaced three moments where shoppers had to work too hard.</p></div><div className="findings">{findings.map(([number, title, detail, response, level]) => <article className="finding" key={number}><span className="finding-num">{number}</span><div className="finding-detail"><div className="finding-title"><h3>{title}</h3><span className={`severity ${level.toLowerCase()}`}>{level} impact</span></div><p>{detail}</p></div><div className="response"><span>Design response</span><p>{response}</p></div></article>)}</div></section>

      <section className="visual"><div className="visual-inner wrap"><div className="visual-copy"><p className="eyebrow">02 — Moodboard & style guide</p><h2>Quiet confidence.<br /><em>Warm character.</em></h2><p>Natural tactility meets clear, modern wayfinding. A palette pulled from clay, leaf, ink, and sun-warmed paper.</p></div><div className="moodboard"><div className="mood-photo large"><img src={heroImage} alt="Warm natural interior textures" loading="lazy" /></div><div className="swatch paper"><span>Paper</span><small>#F4F2E9</small></div><div className="swatch moss"><span>Moss</span><small>#657764</small></div><div className="mood-photo small"><img src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80" alt="A handmade ceramic object with an organic silhouette" loading="lazy" /></div><div className="swatch clay"><span>Clay</span><small>#C8795A</small></div><div className="type-tile"><span>DISPLAY / MANROPE</span><strong>Objects<br /><em>with a past.</em></strong></div></div><div className="system-notes"><span>Type: Manrope + DM Sans</span><span>Voice: considered, never precious</span><span>Shape: soft corners, crisp edges</span><span>Contrast: ink on warm paper</span></div></div></section>

      <section className="responsive wrap"><div className="section-head"><div><p className="eyebrow">03 — Responsive layouts</p><h2>Room to move, <em>on every screen.</em></h2></div><p className="summary">The same clear hierarchy adapts from roomy editorial layouts to one-handed mobile shopping.</p></div><div className="previews"><div className="desktop-preview"><div className="browser"><i /><i /><i /><span>morrow.shop / collection</span></div><div className="desktop-content"><div><small>HOME, AT YOUR OWN PACE</small><strong>Make room<br />for the good<br />everyday.</strong><em>Explore the collection →</em></div><img src={heroImage} alt="Desktop storefront layout preview" loading="lazy" /></div></div><div className="mobile-preview"><div className="mobile-nav"><b>morrow.</b><Menu size={14} /></div><img src={heroImage} alt="Mobile storefront layout preview" loading="lazy" /><small>HOME, AT YOUR OWN PACE</small><strong>Make room for<br />the good everyday.</strong><span>Explore the collection →</span></div><div className="preview-labels"><span>01 / Desktop · 1440 px</span><span>02 / Mobile · 390 px</span><span>Fluid grid · 24 px gutters</span></div></div></section>

      <section className="closing"><p>Less noise. Better choices.<br /><em>More room to live.</em></p><a className="button light" href="#home">Back to the beginning <ArrowUpRight size={16} /></a></section>
    </main>
    <footer className="footer"><a className="logo" href="#home">morrow<span>.</span></a><span>Objects for slower living</span><span>Concept redesign · 2026</span></footer>
  </>;
}

export default App;
