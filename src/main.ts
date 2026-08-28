import './style.css';

export interface Product { id: number; title: string; price: number; category: string; description: string; image: string; }
const API_URL = 'https://fakestoreapi.com/products';
const searchInput = document.querySelector<HTMLInputElement>('#search-input')!;
const categorySelect = document.querySelector<HTMLSelectElement>('#category-select')!;
const grid = document.querySelector<HTMLDivElement>('#product-grid')!;
const status = document.querySelector<HTMLParagraphElement>('#status')!;
const dialog = document.querySelector<HTMLDialogElement>('#details-dialog')!;
const detailsContent = document.querySelector<HTMLDivElement>('#details-content')!;
let products: Product[] = [];

const escapeHtml = (value: string): string => value.replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character] ?? character));
const productCard = ({ id, title, price, category, description, image }: Product): string => `<article class="card"><img src="${image}" alt="${escapeHtml(title)}" loading="lazy"><div class="card-body"><span class="tag">${escapeHtml(category)}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p><div class="card-footer"><strong>$${price.toFixed(2)}</strong><button class="details-button" data-product-id="${id}" type="button">View Details</button></div></div></article>`;
const render = (): void => { const query = searchInput.value.trim().toLowerCase(); const category = categorySelect.value; const visible = products.filter(({ title, category: itemCategory }) => title.toLowerCase().includes(query) && (category === 'all' || itemCategory === category)); grid.innerHTML = visible.map(productCard).join(''); status.textContent = visible.length ? `${visible.length} product${visible.length === 1 ? '' : 's'} found` : 'No products match your search. Try another term or category.'; };
const loadProducts = async (): Promise<void> => { try { status.textContent = 'Loading products...'; const response = await fetch(API_URL); if (!response.ok) throw new Error(`Request failed: ${response.status}`); products = (await response.json()) as Product[]; const categories = [...new Set(products.map(({ category }) => category))].sort(); categorySelect.insertAdjacentHTML('beforeend', categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('')); render(); } catch (error) { console.error(error); status.textContent = 'Unable to load products. Please try again.'; } };
searchInput.value = localStorage.getItem('shop-explorer-search') ?? ''; searchInput.addEventListener('input', () => { localStorage.setItem('shop-explorer-search', searchInput.value); render(); }); categorySelect.addEventListener('change', render);
grid.addEventListener('click', (event) => { const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-product-id]'); if (!button) return; const product = products.find(({ id }) => id === Number(button.dataset.productId)); if (!product) return; const { title, image, description, category, price } = product; detailsContent.innerHTML = `<img class="details-image" src="${image}" alt="${escapeHtml(title)}"><p class="eyebrow">${escapeHtml(category)}</p><h2 id="details-title">${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><strong class="details-price">$${price.toFixed(2)}</strong>`; dialog.showModal(); });
document.querySelector<HTMLButtonElement>('.dialog-close')!.addEventListener('click', () => dialog.close()); dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }); loadProducts();
