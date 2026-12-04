import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import products from './products.json';
import { selectProducts } from './catalog';
import './style.css';

const initial = { query: '', category: 'Toate', maxPrice: '', available: false, order: '' };
const money = amount => amount + ' MDL';

function Filters({ filters, setFilters }) {
  const change = (key, value) => setFilters(current => ({ ...current, [key]: value }));
  return <section className="filters" aria-label="Filtre catalog">
    <label>Caută după nume<input type="search" value={filters.query} onChange={e => change('query', e.target.value)} /></label>
    <label>Categorie<select value={filters.category} onChange={e => change('category', e.target.value)}>
      {['Toate', 'Hârtie', 'Scris', 'Accesorii'].map(c => <option key={c}>{c}</option>)}
    </select></label>
    <label>Preț maxim (MDL)<input type="number" min="0" value={filters.maxPrice} onChange={e => change('maxPrice', e.target.value)} /></label>
    <label>Ordine<select value={filters.order} onChange={e => change('order', e.target.value)}>
      <option value="">Ordinea colecției</option><option value="asc">Preț crescător</option><option value="desc">Preț descrescător</option>
    </select></label>
    <label className="check"><input type="checkbox" checked={filters.available} onChange={e => change('available', e.target.checked)} /> Doar în stoc</label>
    <button onClick={() => setFilters({ ...initial })}> Resetează filtrele </button>
  </section>;
}

function App() {
  const [filters, setFilters] = useState(initial);
  const [detail, setDetail] = useState(null);
  const [page, setPage] = useState('catalog');
  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState('');
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const visible = selectProducts(products, filters);
  
  function addToCart(product) {
  setCart(current => {
    const existingItem = current.find(item => item.id === product.id);
    const currentQuantity = existingItem ? existingItem.quantity : 0;

    if (currentQuantity >= product.stock) {
      setCartMessage('Nu mai există produse disponibile în stoc.');
      return current;
    }

    setCartMessage(product.name + ' a fost adăugat în coș.');

    if (existingItem) {
      return current.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...current, { id: product.id, quantity: 1 }];
  });
}


  return <><header><strong>Fila Studio</strong><nav>
    <button onClick={() => { setPage('catalog'); setDetail(null); }}>Catalog</button>
    <button onClick={() => setPage('cart')}>Coș ({cartCount})</button>  </nav></header><main>
  {cartMessage && <p role="status">{cartMessage}</p>}
  {page === 'cart' ? <><h1>Coșul meu</h1>
  {cart.length === 0 ? <p>Coșul este gol.</p> :
    <>
      {cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return null;

        return <article key={item.id}>
          <h2>{product.name}</h2>
          <p>Cantitate: {item.quantity}</p>
          <p>Preț unitar: {money(product.price)}</p>
          <p>Subtotal: {money(product.price * item.quantity)}</p>
        </article>;
      })}
      <h2>Total: {money(cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
      }, 0))}</h2>
    </>
  }
</> :
    detail ? <><button onClick={() => setDetail(null)}>← Înapoi la catalog</button>
      <h1>{detail.name}</h1><article><div className="art">{detail.icon}</div>
      <p>Cod produs: {detail.id}</p><p>{detail.category} · Stoc: {detail.stock} buc.</p>
      <strong>{money(detail.price)}</strong>
      <button disabled={detail.stock <= (cart.find(item => item.id === detail.id)?.quantity || 0)} onClick={() => addToCart(detail)}>Adaugă în coș </button></article></> :
    <><h1>Papetărie</h1><Filters filters={filters} setFilters={setFilters}/>
      <p aria-live="polite">{visible.length} produse găsite</p>
      {!visible.length && <p>Niciun produs pentru selecția curentă.</p>}
      <section className="grid">{visible.map(p => <article key={p.id}>
        <div className="art" aria-hidden="true">{p.icon}</div><small>{p.category} · {p.id}</small>
        <h2>{p.name}</h2><p>{p.stock ? p.stock + ' buc. în stoc' : 'Stoc epuizat'}</p>
        <strong>{money(p.price)}</strong><div className="actions"><button onClick={() => setDetail(p)}>Detalii</button>
        <button disabled={p.stock <= (cart.find(item => item.id === p.id)?.quantity || 0)} onClick={() => addToCart(p)}> Adaugă în coș </button></div>
      </article>)}</section></>}
  </main></>;
}
createRoot(document.getElementById('root')).render(<App/>);