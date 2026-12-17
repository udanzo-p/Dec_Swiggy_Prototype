// Sample data that answers in the same shapes as the Swiggy MCP tools (per the Builders Club reference).
// Used two ways: by the bundled demo MCP server (npm run demo) and directly in the page when no server is running.
// Every restaurant, dish, price and slot here is invented.

const R = [
  { id: 'r101', name: 'Shawarma Street', cuisines: ['Lebanese', 'Rolls'], avgRating: 4.4, totalRatings: '1.2K+', costForTwo: 300, areaName: 'Hirapur', distanceKm: 1.2, eta: 18 },
  { id: 'r102', name: 'Roll Junction', cuisines: ['Rolls', 'Fast Food'], avgRating: 4.2, totalRatings: '800+', costForTwo: 250, areaName: 'Saraidhela', distanceKm: 2.1, eta: 24 },
  { id: 'r103', name: 'Grill Adda', cuisines: ['Grill', 'Burgers'], avgRating: 4.1, totalRatings: '500+', costForTwo: 400, areaName: 'Bank More', distanceKm: 3.4, eta: 31 },
  { id: 'r104', name: 'Night Dhaba', cuisines: ['North Indian', 'Snacks'], avgRating: 4.3, totalRatings: '2.1K+', costForTwo: 200, areaName: 'Police Line', distanceKm: 0.9, eta: 15 },
  { id: 'r105', name: 'Cafe Corner', cuisines: ['Cafe', 'Beverages'], avgRating: 4.5, totalRatings: '950+', costForTwo: 350, areaName: 'Hirapur', distanceKm: 1.8, eta: 22 },
  { id: 'r106', name: 'Bowl Co.', cuisines: ['Healthy', 'Bowls'], avgRating: 4.6, totalRatings: '640+', costForTwo: 400, areaName: 'Saraidhela', distanceKm: 2.4, eta: 26 },
  { id: 'r107', name: 'Fit Kitchen', cuisines: ['Healthy', 'Salads'], avgRating: 4.4, totalRatings: '310+', costForTwo: 450, areaName: 'Bank More', distanceKm: 3.6, eta: 33 },
  { id: 'r108', name: 'Pizza Chowk', cuisines: ['Pizza', 'Italian'], avgRating: 4.2, totalRatings: '1.5K+', costForTwo: 500, areaName: 'City Centre', distanceKm: 2.7, eta: 28 },
  { id: 'r109', name: 'Biryani House', cuisines: ['Biryani', 'Mughlai'], avgRating: 4.5, totalRatings: '3.4K+', costForTwo: 450, areaName: 'Bank More', distanceKm: 3.1, eta: 30 },
  { id: 'r110', name: 'Ghar Rasoi', cuisines: ['Home Food', 'North Indian'], avgRating: 4.3, totalRatings: '420+', costForTwo: 200, areaName: 'Police Line', distanceKm: 1.1, eta: 17 },
  { id: 'r111', name: 'Momo Hut', cuisines: ['Tibetan', 'Chinese'], avgRating: 4.1, totalRatings: '700+', costForTwo: 200, areaName: 'Hirapur', distanceKm: 1.5, eta: 19 },
  { id: 'r112', name: 'Burger Yard', cuisines: ['Burgers', 'American'], avgRating: 4.3, totalRatings: '1.1K+', costForTwo: 350, areaName: 'City Centre', distanceKm: 2.2, eta: 23 }
];
const M = [
  ['r101', 'Chicken Shawarma Roll', 149, 0, 1], ['r101', 'Paneer Shawarma Roll', 139, 1, 0], ['r101', 'Shawarma Rice Bowl', 179, 0, 0],
  ['r102', 'Chicken Shawarma Roll', 139, 0, 0], ['r102', 'Paneer Kathi Roll', 99, 1, 1], ['r102', 'Egg Roll', 79, 0, 0], ['r102', 'Veg Club Sandwich', 109, 1, 0],
  ['r103', 'Chicken Shawarma Roll', 159, 0, 0], ['r103', 'Grilled Chicken Burger', 169, 0, 1], ['r103', 'Grilled Chicken Breast with Veggies', 229, 0, 0], ['r103', 'Paneer Tikka', 189, 1, 0],
  ['r104', 'Cheese Maggi', 79, 1, 1], ['r104', 'Egg Bhurji with 4 Roti', 119, 0, 1], ['r104', 'Aloo Paratha with Curd', 89, 1, 0], ['r104', 'Masala Maggi', 59, 1, 0], ['r104', 'Chicken Biryani', 169, 0, 0],
  ['r105', 'Cold Coffee', 79, 1, 1], ['r105', 'Cheese Maggi', 99, 1, 0], ['r105', 'Loaded Crispy Burger', 189, 0, 0], ['r105', 'Grilled Paneer Sandwich', 129, 1, 0], ['r105', 'Hazelnut Cold Coffee', 119, 1, 0],
  ['r106', 'Paneer Tikka Protein Bowl', 169, 1, 1], ['r106', 'Chicken Protein Bowl', 199, 0, 1], ['r106', 'Rajma Rice Bowl', 129, 1, 0], ['r106', 'Soya Chunk Protein Bowl', 139, 1, 0],
  ['r107', 'Grilled Chicken Salad', 189, 0, 1], ['r107', 'Paneer Tikka Salad', 179, 1, 0], ['r107', 'High Protein Egg Bowl', 159, 0, 0],
  ['r108', 'Farmhouse Pizza Medium', 299, 1, 1], ['r108', 'Family Pizza 12 inch', 429, 1, 0], ['r108', 'Chicken Tikka Pizza Medium', 349, 0, 0], ['r108', 'Margherita Pizza Regular', 149, 1, 0],
  ['r109', 'Chicken Dum Biryani', 219, 0, 1], ['r109', 'Chicken Biryani Bucket (Serves 4)', 549, 0, 1], ['r109', 'Veg Biryani', 169, 1, 0], ['r109', 'Mutton Biryani', 299, 0, 0],
  ['r110', 'Veg Thali', 129, 1, 1], ['r110', 'Litti Chokha', 99, 1, 1], ['r110', 'Rajma Chawal', 99, 1, 0], ['r110', 'Aloo Paratha (2 pcs)', 79, 1, 0], ['r110', 'Egg Curry Thali', 139, 0, 0],
  ['r111', 'Chicken Steamed Momos (8 pcs)', 109, 0, 1], ['r111', 'Veg Fried Momos (8 pcs)', 89, 1, 0], ['r111', 'Paneer Momos (8 pcs)', 99, 1, 0],
  ['r112', 'Loaded Crispy Burger', 179, 0, 1], ['r112', 'Veg Crunch Burger', 99, 1, 0], ['r112', 'Double Chicken Burger', 219, 0, 0], ['r112', 'Chicken Club Sandwich', 149, 0, 0]
].map((m, i) => ({ id: 'm' + (1000 + i), rid: m[0], name: m[1], price: m[2], isVeg: !!m[3], best: !!m[4] }));
const rest = id => R.find(r => r.id === id);
const match = (q, text) => { const t = text.toLowerCase(); const w = String(q || '').toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length > 2); return w.length ? w.filter(x => t.includes(x)).length / w.length : 0; };
const ADDR = [
  { id: 'addr_jasper', addressLine: 'Jasper Hostel, IIT (ISM), Dhanbad', phoneNumber: '98XXXXXX10', addressCategory: 'Other', addressTag: 'Hostel' },
  { id: 'addr_gate', addressLine: 'Main Gate, IIT (ISM), Dhanbad', phoneNumber: '98XXXXXX10', addressCategory: 'Other', addressTag: 'Main Gate' }
];
const D = [
  { id: 'd201', name: 'Rooftop Grill House', cuisine: 'North Indian, Barbeque', locality: 'City Centre', area: 'Dhanbad', rating: { value: 4.4, count: 820 }, costForTwo: 900, distance: '3.2 km', highlights: ['Rooftop', 'Cake allowed'], offers: [{ offerTitle: 'Flat 15% off', offerDescription: 'On total bill, Mon to Thu' }], tags: 'rooftop barbeque birthday north indian' },
  { id: 'd202', name: 'Cafe Courtyard', cuisine: 'Cafe, Continental', locality: 'Hirapur', area: 'Dhanbad', rating: { value: 4.5, count: 610 }, costForTwo: 700, distance: '2.1 km', highlights: ['Quiet corners', 'Well lit'], offers: [{ offerTitle: 'Flat 10% off', offerDescription: 'On total bill' }], tags: 'cafe quiet coffee continental' },
  { id: 'd203', name: 'Thali Junction', cuisine: 'North Indian, Thali', locality: 'Saraidhela', area: 'Dhanbad', rating: { value: 4.2, count: 1400 }, costForTwo: 500, distance: '1.4 km', highlights: ['Family seating', 'Pure veg'], offers: [{ offerTitle: 'Free dessert', offerDescription: 'For groups of 6 or more' }], tags: 'family thali north indian veg buffet' },
  { id: 'd204', name: 'Pind Dhaba', cuisine: 'Punjabi, North Indian', locality: 'Bank More', area: 'Dhanbad', rating: { value: 4.1, count: 980 }, costForTwo: 400, distance: '2.6 km', highlights: ['Long tables', 'Groups of 10 to 20'], offers: [{ offerTitle: 'Flat 20% off', offerDescription: 'On total bill' }], tags: 'punjabi north indian group buffet family' },
  { id: 'd205', name: 'Midnight Diner', cuisine: 'Chinese, Fast Food', locality: 'City Centre', area: 'Dhanbad', rating: { value: 4.0, count: 450 }, costForTwo: 600, distance: '4.0 km', highlights: ['Open till 1 AM'], offers: [], tags: 'late night chinese pizza cafe' },
  { id: 'd206', name: 'The Pizza Loft', cuisine: 'Pizza, Italian', locality: 'Hirapur', area: 'Dhanbad', rating: { value: 4.3, count: 530 }, costForTwo: 650, distance: '1.9 km', highlights: ['Board games', 'Group tables'], offers: [{ offerTitle: 'Flat 15% off', offerDescription: 'On total bill' }], tags: 'pizza italian cafe group' }
];
const EV = [
  { eventId: 'e301', eventName: 'India vs Australia: Big Screen Match Night', venueName: 'Cafe Courtyard', area: 'Hirapur', date: 'Sat, 7:00 PM', price: '199' },
  { eventId: 'e302', eventName: 'Open Mic and Stand-up Night', venueName: 'The Pizza Loft', area: 'Hirapur', date: 'Sat, 8:30 PM', price: '149' },
  { eventId: 'e303', eventName: 'College Bands Live', venueName: 'Rooftop Grill House', area: 'City Centre', date: 'Sun, 7:30 PM', price: '249' }
];
const P = [
  ['Protein Bar Peanut Butter', 'FitBite', 60, 50, '45 g'], ['Trail Mix Nuts and Berries', 'NutHouse', 149, 129, '200 g'], ['Instant Coffee Sachets', 'BrewDay', 99, 85, '10 x 2 g'],
  ['Energy Drink', 'Volt', 110, 99, '250 ml'], ['Bananas', 'Fresh', 40, 35, '6 pcs'], ['Greek Yogurt Cup', 'DairyBest', 60, 55, '100 g'],
  ['Protein Milkshake Chocolate', 'DairyBest', 65, 60, '200 ml'], ['Electrolyte Drink Orange', 'Hydra', 45, 40, '200 ml'], ['Roasted Chana', 'NutHouse', 45, 35, '100 g'],
  ['Instant Noodles Masala', 'Slurp', 56, 52, '4 pack'], ['Digestive Biscuits', 'CrunchCo', 40, 35, '250 g'], ['Peanut Butter Crunchy', 'FitBite', 199, 169, '340 g']
].map((p, i) => ({ displayName: p[0], brand: p[1], inStock: true, isAvail: true, productId: 'p' + (500 + i), parentProductId: 'pp' + (500 + i), variations: [{ spinId: 'spin' + (500 + i), skuId: 'sku' + (500 + i), quantityDescription: p[4], displayName: p[0], brandName: p[1], price: { mrp: p[2], offerPrice: p[3] }, isInStockAndAvailable: true, sla: { value: 10, unit: 'mins' } }] }));

const carts = {};      // one food cart per address, like the real server
let orderSeq = 7000;
const ok = (data, extra) => ({ success: true, data, ...(extra || {}) });
const fail = message => ({ success: false, error: { message } });
function menuItem(m) { const r = rest(m.rid); return { name: m.name, price: m.price, isVeg: m.isVeg, menu_item_id: m.id, inStock: 1, restaurant_id: r.id, restaurant_name: r.name, rating: String(r.avgRating), totalRatings: r.totalRatings, hasVariants: false, hasAddons: false, isBestseller: m.best, priceModel: 'additive', variations: [], addons: [] }; }
function cartView(c) {
  const items = c.items.map(i => { const m = M.find(x => x.id === i.menu_item_id); return { menu_item_id: m.id, name: m.name, quantity: i.quantity, is_veg: m.isVeg, subtotal: m.price * i.quantity, total: m.price * i.quantity, final_price: m.price * i.quantity, in_stock: true, variants: [], addons: [], valid_addons: [] }; });
  const item_total = items.reduce((a, i) => a + i.total, 0), r = rest(c.rid), del = c.coupon === 'CAMPUSFREE' ? 0 : Math.round(20 + r.distanceKm * 8), disc = c.coupon === 'STUDENT60' && item_total >= 199 ? 60 : 0, tax = Math.round(item_total * 0.05 * 100) / 100;
  return { cart_id: 'cart_' + c.rid, result: 'OK', restaurant: { id: r.id, name: r.name, area: r.areaName, deliverySubtitle: r.eta + ' mins' }, items, item_count: items.reduce((a, i) => a + i.quantity, 0),
    pricing: { item_total, delivery_charge: del, delivery_charge_strikeoff: Math.round(20 + r.distanceKm * 8), taxes_and_charges: tax, to_pay: Math.round((item_total + del + tax - disc) * 100) / 100 },
    offers: { coupon_applied: c.coupon || null, coupon_discount: disc, free_delivery_applied: del === 0 } };
}
function slotsFor(d) {
  const now = new Date(), day = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dateStr = day.getFullYear() + '-' + String(day.getMonth() + 1).padStart(2, '0') + '-' + String(day.getDate()).padStart(2, '0');
  const times = d.id === 'd205' ? [21, 22, 23] : [19, 19.5, 20, 20.5, 21, 21.5];
  return times.map((h, i) => { const t = new Date(day.getTime() + h * 3600e3), hh = Math.floor(h), mm = h % 1 ? '30' : '00'; return { isFree: true, slotId: 100 + i, displayTime: (hh > 12 ? hh - 12 : hh) + ':' + mm + ' PM', reservationTime: Math.floor(t.getTime() / 1000), slotGroupName: 'Dinner', availableInventory: 6 - i, dateStr, deals: [{ itemId: d.id + '-t1', ticketId: 't1', slotId: 100 + i, title: 'Free table booking', discountPercentage: 0, bookingPrice: 0, isFree: true, availableInventory: 6 - i, soldOut: false }] }; });
}

export function mockCall(server, tool, a = {}) {
  if (server === 'food') {
    if (tool === 'get_addresses') return ok({ addresses: ADDR, pagination: { page: 1, pageSize: 10, total: ADDR.length, totalPages: 1, hasMore: false }, resolution: { defaultAddressId: ADDR[0].id, resolutionSource: 'ranked_saved_address', needsUserClarification: false, candidateAddressIds: [] } });
    if (tool === 'search_menu') {
      if (!a.query) return fail('query cannot be empty');
      let L = M.filter(m => (!a.restaurantIdOfAddedItem || m.rid === a.restaurantIdOfAddedItem) && (!a.vegFilter || m.isVeg)).map(m => ({ m, s: match(a.query, m.name + ' ' + rest(m.rid).cuisines.join(' ')) })).filter(x => x.s > 0).sort((x, y) => y.s - x.s || y.m.best - x.m.best);
      return ok({ items: L.slice(0, 12).map(x => menuItem(x.m)), query: a.query, totalItems: L.length, hasMore: false, nextOffset: 0 });
    }
    if (tool === 'search_restaurants') {
      if (!a.query) return fail('query cannot be empty');
      const dishes = M.map(m => ({ m, s: match(a.query, m.name) })).filter(x => x.s >= 0.5).sort((x, y) => y.s - x.s).slice(0, 12).map(({ m }) => { const r = rest(m.rid); return { id: m.id, name: m.name, price: m.price, isVeg: m.isVeg, description: '', category: r.cuisines[0], inStock: true, restaurantId: r.id, restaurantName: r.name, restaurantRating: r.avgRating, restaurantAreaName: r.areaName, deliveryTimeMinutes: r.eta }; });
      const ids = new Set(dishes.map(d => d.restaurantId));
      const rs = R.filter(r => ids.has(r.id) || match(a.query, r.name + ' ' + r.cuisines.join(' ')) > 0).map(r => ({ id: r.id, name: r.name, cuisines: r.cuisines, avgRating: r.avgRating, totalRatings: r.totalRatings, costForTwo: r.costForTwo, areaName: r.areaName, distanceKm: r.distanceKm, deliveryTimeMinutes: r.eta, deliveryTimeRange: r.eta + '-' + (r.eta + 5) + ' mins', availabilityStatus: 'OPEN' }));
      return ok({ restaurants: rs, dishes, nextOffset: 0, query: a.query, totalRestaurants: rs.length, hasMore: false });
    }
    if (tool === 'get_restaurant_menu') { const L = M.filter(m => m.rid === a.restaurantId); return ok({ restaurantId: a.restaurantId, categories: [{ name: 'Recommended', items: L.map(menuItem) }], hasMore: false, page: 1 }); }
    if (tool === 'update_food_cart') {
      if (!rest(a.restaurantId)) return fail('Unknown restaurantId');
      const items = (a.cartItems || []).filter(i => M.find(m => m.id === i.menu_item_id && m.rid === a.restaurantId));
      if ((a.cartItems || []).length && !items.length) return fail('Item does not belong to this restaurant');
      const key = a.addressId || 'guest'; carts[key] = { rid: a.restaurantId, items, coupon: null }; return ok(cartView(carts[key]));
    }
    if (tool === 'get_food_cart') { const c = carts[a.addressId]; if (!c || !c.items.length) return fail('Cart is empty'); return ok(cartView(c), { addressId: a.addressId, availablePaymentMethods: ['Cash', 'UPI'] }); }
    if (tool === 'fetch_food_coupons') return ok({ coupon_sections: [{ title: 'Best offers', coupons: [{ id: 'STUDENT60', title: 'Flat ₹60 off', description: 'On orders above ₹199' }, { id: 'CAMPUSFREE', title: 'Free delivery', description: 'On this order' }] }] });
    if (tool === 'apply_food_coupon') { const c = carts[a.addressId]; if (!c) return fail('Cart is empty'); c.coupon = a.couponCode; return ok(cartView(c)); }
    if (tool === 'flush_food_cart') { delete carts[a.addressId]; return ok({ result: 'CLEARED' }); }
    if (tool === 'place_food_order') { const c = carts[a.addressId]; if (!c || !c.items.length) return fail('Cart is empty'); const v = cartView(c); delete carts[a.addressId]; return ok({ orderId: 'DEMO' + (++orderSeq), status: 'CONFIRMED', restaurantName: v.restaurant.name, totalAmount: v.pricing.to_pay, estimatedDelivery: v.restaurant.deliverySubtitle, deliveryAddress: (ADDR.find(x => x.id === a.addressId) || ADDR[0]).addressLine, items: v.items }); }
    if (tool === 'track_food_order') return ok({ orders: [{ orderId: a.orderId, orderStatus: 'Preparing your order', etaText: 'Arriving in 22 mins' }] });
  }
  if (server === 'im') {
    if (tool === 'get_addresses') return mockCall('food', tool, a);
    if (tool === 'search_products') { const L = P.map(p => ({ p, s: match(a.query, p.displayName + ' ' + p.brand + ' snack study') })).filter(x => x.s > 0).sort((x, y) => y.s - x.s); return ok({ products: (L.length ? L : P.map(p => ({ p }))).slice(0, 8).map(x => x.p), nextOffset: '0' }); }
  }
  if (server === 'dineout') {
    if (tool === 'search_restaurants_dineout') { let L = D.map(d => ({ d, s: match(a.query, d.name + ' ' + d.cuisine + ' ' + d.tags) })).filter(x => x.s > 0).sort((x, y) => y.s - x.s).map(x => x.d); if (!L.length) L = D; return ok({ restaurants: L.slice(0, a.limit || 10).map(({ tags, ...d }) => d), latitude: a.latitude, longitude: a.longitude, total: L.length, offset: 0 }); }
    if (tool === 'get_available_slots') { const d = D.find(x => x.id === a.restaurantId); if (!d) return fail('Unknown restaurantId'); const s = slotsFor(d); return ok({ restaurantId: d.id, restaurantName: d.name, date: s[0].dateStr, guestCount: 2, latitude: a.latitude, longitude: a.longitude, slots: s }); }
    if (tool === 'book_table') { const d = D.find(x => x.id === a.restaurantId); if (!d) return fail('Unknown restaurantId'); return ok({ orderId: 'DEMO-DO-' + (++orderSeq), isDineout: true, restaurantName: d.name, reservationTime: a.reservationTime, guestCount: a.guestCount, status: 'CONFIRMED' }); }
  }
  if (server === 'scenes') {
    if (tool === 'discover_events') return ok({ events: EV, collectionChips: [{ collectionIdentifier: 'comedy', label: 'Comedy' }, { collectionIdentifier: 'music', label: 'Music' }] });
  }
  return fail('Tool ' + tool + ' is not part of the demo data set');
}

// Tool lists the demo MCP server advertises (name + one-line description).
export const MOCK_TOOLS = {
  food: ['get_addresses', 'search_menu', 'search_restaurants', 'get_restaurant_menu', 'update_food_cart', 'get_food_cart', 'fetch_food_coupons', 'apply_food_coupon', 'flush_food_cart', 'place_food_order', 'track_food_order'],
  im: ['get_addresses', 'search_products'],
  dineout: ['search_restaurants_dineout', 'get_available_slots', 'book_table'],
  scenes: ['discover_events']
};
