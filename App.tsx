import React, { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { colors } from './src/theme';
import { products, Product } from './src/data';
import { CustomerProfile, getSavedCustomer, logoutCustomer, registerCustomer } from './src/api/client';

type Tab = 'Home' | 'Basket' | 'Quotes' | 'Orders' | 'Profile';
type BasketLine = { product: Product; quantity: number; custom?: boolean };

const categories = [
  { name: 'Vegetables', icon: '🥬', tint: '#EAF7EE' },
  { name: 'Fruits', icon: '🍎', tint: '#FFF0E8' },
  { name: 'Dairy', icon: '🥛', tint: '#EAF3FF' },
  { name: 'Groceries', icon: '🍚', tint: '#F1EDFF' },
];

function Button({ label, onPress, secondary = false }: { label: string; onPress: () => void; secondary?: boolean }) {
  return <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary]}><Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>{label}</Text></TouchableOpacity>;
}
function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>{title}</Text>{action ? <TouchableOpacity onPress={onAction}><Text style={styles.link}>{action}</Text></TouchableOpacity> : null}</View>;
}
function App() {
  const [tab, setTab] = useState<Tab>('Home');
  const [basket, setBasket] = useState<BasketLine[]>([]);
  const [search, setSearch] = useState('');
  const [customName, setCustomName] = useState('');
  const [customQty, setCustomQty] = useState('1');
  const [language, setLanguage] = useState<'EN' | 'ಕನ್ನಡ'>('EN');
  const [quoteSent, setQuoteSent] = useState(false);
  const [acceptedQuote, setAcceptedQuote] = useState(false);
  const [category, setCategory] = useState('All');
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileBusy, setProfileBusy] = useState(false);
  const [profileError, setProfileError] = useState('');

  useEffect(() => { getSavedCustomer().then(setCustomer).catch(() => setCustomer(null)); }, []);

  const saveProfile = async () => {
    const name = profileName.trim();
    const digits = profilePhone.replace(/[\s()-]/g, '');
    const phone = digits.startsWith('+') ? digits : digits.startsWith('91') && digits.length === 12 ? '+' + digits : '+91' + digits;
    if (name.length < 2) { setProfileError('Enter your name (at least 2 characters).'); return; }
    if (!/^\+91[6-9]\d{9}$/.test(phone)) { setProfileError('Enter a valid 10-digit Indian mobile number.'); return; }
    setProfileBusy(true); setProfileError('');
    try { const saved = await registerCustomer(name, phone); setCustomer(saved); setProfileName(''); setProfilePhone(''); }
    catch (error) { setProfileError(error instanceof Error ? error.message : 'Could not save your profile.'); }
    finally { setProfileBusy(false); }
  };

  const signOut = async () => {
    try { await logoutCustomer(); } finally { setCustomer(null); setProfileName(''); setProfilePhone(''); }
  };

  const totalItems = basket.reduce((sum, line) => sum + line.quantity, 0);
  const filteredProducts = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase())), [category, search]);
  const addProduct = (product: Product) => setBasket(current => {
    const existing = current.find(line => line.product.id === product.id);
    return existing ? current.map(line => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { product, quantity: 1 }];
  });
  const changeQty = (id: string, delta: number) => setBasket(current => current.map(line => line.product.id === id ? { ...line, quantity: Math.max(0, Number((line.quantity + delta).toFixed(2))) } : line).filter(line => line.quantity > 0));
  const addCustom = () => {
    const name = customName.trim();
    const qty = Number(customQty);
    if (!name || !Number.isFinite(qty) || qty <= 0) { Alert.alert('Check item details', 'Enter an item name and a quantity greater than zero.'); return; }
    const custom: Product = { id: 'custom-' + Date.now(), name, category: 'Custom item', unit: 'quantity', price: 0, emoji: '📝' };
    setBasket(current => [...current, { product: custom, quantity: qty, custom: true }]);
    setCustomName(''); setCustomQty('1');
    Alert.alert('Added to your list', name + ' has been added.');
  };
  const go = (next: Tab) => setTab(next);

  const Header = () => <View style={styles.header}>
    <View style={{ flex: 1 }}>
      <Text style={styles.eyebrow}>YOUR NEIGHBOURHOOD STORE</Text>
      <Text style={styles.brand}>Kirana Neighbours</Text>
      <TouchableOpacity onPress={() => Alert.alert('Set your area', 'Location detection and manual area selection will be connected in the next development milestone.')}><Text style={styles.location}>📍 Set your pickup area  <Text style={styles.link}>Change</Text></Text></TouchableOpacity>
    </View>
    <TouchableOpacity style={styles.language} onPress={() => setLanguage(language === 'EN' ? 'ಕನ್ನಡ' : 'EN')}><Text style={styles.languageText}>{language}</Text></TouchableOpacity>
  </View>;

  const ProductRow = ({ item }: { item: Product }) => {
    const line = basket.find(x => x.product.id === item.id);
    return <View style={styles.productRow}>
      <View style={styles.productEmoji}><Text style={{ fontSize: 23 }}>{item.emoji}</Text></View>
      <View style={{ flex: 1 }}><Text style={styles.productName}>{item.name}</Text><Text style={styles.productMeta}>Indicative ₹{item.price}/{item.unit}</Text></View>
      {line ? <View style={styles.qtyControl}><TouchableOpacity onPress={() => changeQty(item.id, -1)}><Text style={styles.qtySymbol}>−</Text></TouchableOpacity><Text style={styles.qtyValue}>{line.quantity}</Text><TouchableOpacity onPress={() => changeQty(item.id, 1)}><Text style={styles.qtySymbol}>+</Text></TouchableOpacity></View> : <TouchableOpacity style={styles.addButton} onPress={() => addProduct(item)}><Text style={styles.addText}>+ Add</Text></TouchableOpacity>}
    </View>;
  };

  const Home = () => <ScrollView contentContainerStyle={styles.page}>
    <Header />
    <View style={styles.searchBox}><Text style={styles.searchGlyph}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Search rice, milk, vegetables..." placeholderTextColor={colors.muted} style={styles.searchInput} /></View>
    <View style={styles.hero}>
      <Text style={styles.heroTag}>SHOP LOCAL. SAVE SMART.</Text>
      <Text style={styles.heroTitle}>Your local shops, all in one place.</Text>
      <Text style={styles.heroBody}>Make one shopping list. Receive offers from nearby Kirana stores. Choose where to shop.</Text>
      <Button label="Create shopping list  →" onPress={() => go('Basket')} />
    </View>
    <SectionTitle title="Browse categories" action="Clear" onAction={() => setCategory('All')} />
    <View style={styles.categoryGrid}>{categories.map(item => <TouchableOpacity key={item.name} onPress={() => { setCategory(item.name === 'Groceries' ? 'Staples' : item.name); setSearch(''); }} style={[styles.categoryCard, { backgroundColor: item.tint, borderColor: category === item.name ? colors.blue : item.tint }]}><Text style={styles.categoryIcon}>{item.icon}</Text><Text style={styles.categoryName}>{item.name}</Text></TouchableOpacity>)}</View>
    <SectionTitle title={search ? 'Search results' : 'Popular items'} action={category !== 'All' ? 'Show all' : undefined} onAction={() => setCategory('All')} />
    {filteredProducts.map(item => <ProductRow key={item.id} item={item} />)}
    <SectionTitle title="Quick actions" />
    <TouchableOpacity style={styles.actionCard} onPress={() => go('Orders')}><Text style={styles.actionIcon}>🧺</Text><View style={{ flex: 1 }}><Text style={styles.actionTitle}>Order again</Text><Text style={styles.actionSub}>Repeat items from a previous shopping list</Text></View><Text style={styles.chevron}>›</Text></TouchableOpacity>
    <TouchableOpacity style={styles.actionCard} onPress={() => Alert.alert('Saved lists', 'Saved household lists will be available after account and cloud sync setup.')}><Text style={styles.actionIcon}>📋</Text><View style={{ flex: 1 }}><Text style={styles.actionTitle}>Saved shopping lists</Text><Text style={styles.actionSub}>Keep weekly and monthly baskets ready</Text></View><Text style={styles.chevron}>›</Text></TouchableOpacity>
  </ScrollView>;

  const Basket = () => <ScrollView contentContainerStyle={styles.page}>
    <Text style={styles.screenTitle}>Shopping list</Text><Text style={styles.screenSub}>Add catalogue items or type anything you need.</Text>
    <SectionTitle title="Add an item" />
    <View style={styles.customBox}><TextInput value={customName} onChangeText={setCustomName} placeholder="e.g. Toor dal, 500 g" style={styles.customInput} /><View style={styles.customBottom}><TextInput value={customQty} onChangeText={setCustomQty} keyboardType="decimal-pad" placeholder="Quantity" style={styles.qtyInput} /><Button label="Add item" onPress={addCustom} /></View></View>
    <SectionTitle title="Popular items" />
    {products.map(item => <ProductRow key={item.id} item={item} />)}
    <SectionTitle title={'Your list (' + basket.length + ' items)'} />
    {basket.length === 0 ? <View style={styles.empty}><Text style={styles.emptyIcon}>🧺</Text><Text style={styles.emptyTitle}>Your list is empty</Text><Text style={styles.screenSub}>Add a few items to get started.</Text></View> : basket.map(line => <View key={line.product.id} style={styles.productRow}><View style={styles.productEmoji}><Text style={{ fontSize: 22 }}>{line.product.emoji}</Text></View><View style={{ flex: 1 }}><Text style={styles.productName}>{line.product.name}</Text><Text style={styles.productMeta}>{line.custom ? 'Custom item · quantity entered by you' : 'Indicative price only · final store price may differ'}</Text></View><View style={styles.qtyControl}><TouchableOpacity onPress={() => changeQty(line.product.id, -1)}><Text style={styles.qtySymbol}>−</Text></TouchableOpacity><Text style={styles.qtyValue}>{line.quantity}</Text><TouchableOpacity onPress={() => changeQty(line.product.id, 1)}><Text style={styles.qtySymbol}>+</Text></TouchableOpacity></View></View>)}
    {basket.length > 0 ? <View style={styles.submitPanel}><Text style={styles.submitNote}>Your list will be shared with nearby approved stores. No payment is collected in this app.</Text><Button label={quoteSent ? 'Enquiry submitted ✓' : 'Request store quotations'} onPress={() => { setQuoteSent(true); go('Quotes'); }} /></View> : null}
  </ScrollView>;

  const Quotes = () => <ScrollView contentContainerStyle={styles.page}>
    <Text style={styles.screenTitle}>Store quotations</Text><Text style={styles.screenSub}>Compare store offers before choosing where to collect.</Text>
    {!quoteSent ? <View style={styles.empty}><Text style={styles.emptyIcon}>🏪</Text><Text style={styles.emptyTitle}>No enquiry sent yet</Text><Text style={styles.screenSub}>Add items to your shopping list and request quotations.</Text><Button label="Build shopping list" onPress={() => go('Basket')} /></View> : <>
      <View style={styles.notice}><Text style={styles.noticeTitle}>Demo preview</Text><Text style={styles.noticeText}>These sample stores and prices are illustrative. Real nearby store quotations need the backend and store app.</Text></View>
      {[{ name: 'Sri Lakshmi Stores', area: 'Your neighbourhood · sample', price: '₹486.00', note: 'Complete quotation', complete: true }, { name: 'Mahalakshmi General Store', area: 'Nearby · sample', price: '₹452.00', note: 'Partial quotation · 2 items unavailable', complete: false }].map(store => <View key={store.name} style={styles.quoteCard}><View style={styles.quoteTop}><View style={styles.storeAvatar}>🏪</View><View style={{ flex: 1 }}><Text style={styles.storeName}>{store.name}</Text><Text style={styles.productMeta}>{store.area}</Text></View><Text style={styles.quotePrice}>{store.price}</Text></View><Text style={[styles.quoteNote, !store.complete && { color: colors.orange }]}>{store.note}</Text><Button label={acceptedQuote ? 'Selected ✓' : store.complete ? 'Choose this store' : 'View missing items'} secondary={!store.complete} onPress={() => { if (store.complete) { setAcceptedQuote(true); Alert.alert('Store selected', 'This is a demo selection. Live order confirmation will be connected later.'); } else Alert.alert('Items unavailable', 'This sample quote is missing two items. Partial totals should not be compared with complete baskets.'); }} /></View>)}
    </>}
  </ScrollView>;

  const Orders = () => <ScrollView contentContainerStyle={styles.page}>
    <Text style={styles.screenTitle}>Your orders</Text><Text style={styles.screenSub}>Track confirmed store pickups and previous purchases.</Text>
    {acceptedQuote ? <View style={styles.orderCard}><Text style={styles.statusPill}>STORE SELECTED · DEMO</Text><Text style={styles.storeName}>Sri Lakshmi Stores</Text><Text style={styles.productMeta}>Pickup slot and packing status will appear here after store confirmation.</Text></View> : <View style={styles.empty}><Text style={styles.emptyIcon}>📦</Text><Text style={styles.emptyTitle}>No confirmed orders</Text><Text style={styles.screenSub}>Your accepted store orders will appear here.</Text><Button label="View quotations" onPress={() => go('Quotes')} /></View>}
    <SectionTitle title="How it works" />
    {['Send your shopping list to nearby stores', 'Compare complete and partial quotations', 'Accept the offer and agree on a pickup slot', 'Collect your packed items and pay at the store'].map((item, index) => <View key={item} style={styles.stepRow}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>{index + 1}</Text></View><Text style={styles.stepText}>{item}</Text></View>)}
  </ScrollView>;

  const Profile = () => <ScrollView contentContainerStyle={styles.page}>
    <Text style={styles.screenTitle}>Profile</Text><Text style={styles.screenSub}>Your contact details and shopping preferences.</Text>
    {customer ? <View style={styles.profileCard}>
      <View style={styles.profileAvatar}><Text style={{ fontSize: 26 }}>👤</Text></View>
      <Text style={styles.storeName}>{customer.full_name}</Text>
      <Text style={styles.productMeta}>{customer.phone_e164}</Text>
      <View style={styles.unverifiedTag}><Text style={styles.unverifiedText}>PHONE NOT VERIFIED</Text></View>
      <Text style={styles.profileDisclaimer}>Your number is saved as a contact detail. SMS verification is not enabled yet. This profile is linked to this app installation.</Text>
      <Button label="Sign out on this device" secondary onPress={signOut} />
    </View> : <View style={styles.profileForm}>
      <Text style={styles.sectionTitle}>Create your customer profile</Text>
      <Text style={styles.profileDisclaimer}>Enter your name and mobile number. We will not send an OTP or charge you for SMS in this pilot.</Text>
      <Text style={styles.fieldLabel}>Your name</Text>
      <TextInput value={profileName} onChangeText={setProfileName} placeholder="Enter your full name" autoCapitalize="words" style={styles.profileInput} />
      <Text style={styles.fieldLabel}>Mobile number</Text>
      <TextInput value={profilePhone} onChangeText={setProfilePhone} placeholder="10-digit mobile number" keyboardType="phone-pad" maxLength={14} style={styles.profileInput} />
      <Text style={styles.fieldHint}>India (+91). Your number will remain unverified until SMS OTP is added.</Text>
      {profileError ? <Text style={styles.profileError}>{profileError}</Text> : null}
      <Button label={profileBusy ? 'Saving...' : 'Save profile'} onPress={saveProfile} />
    </View>}
    {[['📍', 'Pickup location', 'Not set'], ['🌐', 'Language', language], ['🔔', 'Notifications', 'Coming soon'], ['🛟', 'Help and support', 'Coming soon']].map(([icon, title, value]) => <TouchableOpacity key={title} style={styles.actionCard} onPress={() => title === 'Language' ? setLanguage(language === 'EN' ? 'ಕನ್ನಡ' : 'EN') : Alert.alert(title, value)}><Text style={styles.actionIcon}>{icon}</Text><View style={{ flex: 1 }}><Text style={styles.actionTitle}>{title}</Text><Text style={styles.actionSub}>{value}</Text></View><Text style={styles.chevron}>›</Text></TouchableOpacity>)}
    <View style={styles.notice}><Text style={styles.noticeTitle}>Pilot payment method</Text><Text style={styles.noticeText}>Pay the store directly when you collect your order. No online payment is taken by this app.</Text></View>
  </ScrollView>;

  const screens: Record<Tab, () => React.JSX.Element> = { Home, Basket, Quotes, Orders, Profile };
  const Screen = screens[tab];
  return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" /><View style={{ flex: 1 }}><Screen /></View>
    <View style={styles.bottomNav}>{(['Home', 'Basket', 'Quotes', 'Orders', 'Profile'] as Tab[]).map((item, index) => <TouchableOpacity key={item} onPress={() => go(item)} style={styles.navItem}><Text style={[styles.navIcon, tab === item && styles.navActive]}>{['⌂', '🧺', '▤', '▣', '◉'][index]}{item === 'Basket' && totalItems > 0 ? <Text style={styles.badge}> {totalItems}</Text> : null}</Text><Text style={[styles.navLabel, tab === item && styles.navLabelActive]}>{item}</Text></TouchableOpacity>)}</View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  page: { paddingHorizontal: 19, paddingTop: 12, paddingBottom: 28 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 19 },
  eyebrow: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.15 },
  brand: { color: colors.navy, fontSize: 24, fontWeight: '900', marginTop: 4 },
  location: { color: colors.muted, fontSize: 12, marginTop: 7 },
  language: { backgroundColor: colors.blueLight, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  languageText: { color: colors.blue, fontWeight: '800', fontSize: 12 },
  searchBox: { height: 51, borderWidth: 1, borderColor: colors.border, borderRadius: 14, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, marginBottom: 18 },
  searchGlyph: { fontSize: 25, color: colors.muted, marginRight: 9 },
  searchInput: { flex: 1, fontSize: 14, color: colors.text },
  hero: { backgroundColor: '#F0F5FF', borderRadius: 18, padding: 18, marginBottom: 22, borderWidth: 1, borderColor: '#E1EAFC' },
  heroTag: { color: colors.blue, fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  heroTitle: { color: colors.navy, fontSize: 25, lineHeight: 31, fontWeight: '900', marginTop: 9 },
  heroBody: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 8, marginBottom: 16 },
  button: { alignSelf: 'flex-start', backgroundColor: colors.blue, borderRadius: 12, paddingHorizontal: 17, paddingVertical: 13, marginTop: 10 },
  buttonText: { color: '#FFFFFF', fontWeight: '900', fontSize: 13 },
  buttonSecondary: { backgroundColor: colors.blueLight, borderWidth: 1, borderColor: '#D7E4FF' },
  buttonSecondaryText: { color: colors.blue },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, marginBottom: 12 },
  sectionTitle: { color: colors.navy, fontSize: 17, fontWeight: '900' },
  link: { color: colors.blue, fontSize: 12, fontWeight: '800' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 19 },
  categoryCard: { width: '48%', minHeight: 91, borderRadius: 16, borderWidth: 1, padding: 13, marginBottom: 10, justifyContent: 'center' },
  categoryIcon: { fontSize: 23, marginBottom: 6 },
  categoryName: { color: colors.text, fontWeight: '800', fontSize: 13 },
  productRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: 11 },
  productEmoji: { width: 45, height: 45, borderRadius: 13, backgroundColor: '#F6F8FC', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  productName: { color: colors.text, fontSize: 13, fontWeight: '800' },
  productMeta: { color: colors.muted, fontSize: 11, marginTop: 4, lineHeight: 16 },
  addButton: { borderWidth: 1, borderColor: colors.blue, borderRadius: 10, paddingHorizontal: 13, paddingVertical: 7 },
  addText: { color: colors.blue, fontWeight: '900', fontSize: 12 },
  qtyControl: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.blueLight, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 5 },
  qtySymbol: { color: colors.blue, fontSize: 18, fontWeight: '800', paddingHorizontal: 5 },
  qtyValue: { color: colors.navy, fontSize: 12, fontWeight: '900', minWidth: 22, textAlign: 'center' },
  actionCard: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 15, padding: 12, marginBottom: 10 },
  actionIcon: { fontSize: 23, width: 42, textAlign: 'center' },
  actionTitle: { color: colors.text, fontSize: 13, fontWeight: '900' },
  actionSub: { color: colors.muted, fontSize: 11, marginTop: 3, lineHeight: 15 },
  chevron: { color: '#8793A7', fontSize: 24, paddingHorizontal: 5 },
  screenTitle: { color: colors.navy, fontSize: 27, fontWeight: '900', marginTop: 10 },
  screenSub: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6, marginBottom: 18 },
  customBox: { borderWidth: 1, borderColor: colors.border, borderRadius: 15, padding: 12, marginBottom: 17 },
  customInput: { color: colors.text, fontSize: 14, paddingVertical: 8 },
  customBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 },
  qtyInput: { color: colors.text, borderWidth: 1, borderColor: colors.border, borderRadius: 9, paddingHorizontal: 10, paddingVertical: 8, minWidth: 85 },
  empty: { alignItems: 'center', paddingVertical: 35, paddingHorizontal: 18, borderWidth: 1, borderColor: colors.border, borderRadius: 18, marginVertical: 12 },
  emptyIcon: { fontSize: 36, marginBottom: 10 },
  emptyTitle: { color: colors.navy, fontSize: 16, fontWeight: '900', marginBottom: 4 },
  submitPanel: { backgroundColor: '#F5F8FF', borderRadius: 15, padding: 14, marginTop: 15 },
  submitNote: { color: colors.muted, fontSize: 11, lineHeight: 16 },
  notice: { backgroundColor: '#FFF7E5', borderRadius: 14, padding: 13, marginBottom: 15 },
  noticeTitle: { color: colors.navy, fontSize: 13, fontWeight: '900', marginBottom: 4 },
  noticeText: { color: '#6F6040', fontSize: 11, lineHeight: 16 },
  quoteCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 14, marginBottom: 12 },
  quoteTop: { flexDirection: 'row', alignItems: 'center' },
  storeAvatar: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.blueLight, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  storeName: { color: colors.navy, fontSize: 15, fontWeight: '900' },
  quotePrice: { color: colors.navy, fontSize: 17, fontWeight: '900' },
  quoteNote: { color: colors.green, fontSize: 11, fontWeight: '800', marginTop: 10 },
  orderCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 15, marginVertical: 12 },
  statusPill: { alignSelf: 'flex-start', backgroundColor: colors.greenLight, color: colors.green, borderRadius: 20, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 5, fontSize: 10, fontWeight: '900', marginBottom: 10 },
  stepRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  stepNumber: { width: 29, height: 29, borderRadius: 15, backgroundColor: colors.blueLight, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  stepNumberText: { color: colors.blue, fontWeight: '900' },
  stepText: { flex: 1, color: colors.text, fontSize: 12, lineHeight: 18 },
  profileCard: { alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 20, marginVertical: 12 },
  profileForm: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 16, marginVertical: 12 },
  fieldLabel: { color: colors.navy, fontSize: 12, fontWeight: '800', marginTop: 14, marginBottom: 6 },
  profileInput: { color: colors.text, fontSize: 14, borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11 },
  fieldHint: { color: colors.muted, fontSize: 10, marginTop: 6, lineHeight: 15 },
  profileDisclaimer: { color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 8 },
  profileError: { color: '#B42318', fontSize: 12, marginTop: 10 },
  unverifiedTag: { backgroundColor: '#FFF3D6', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, marginTop: 10 },
  unverifiedText: { color: '#8A5A00', fontSize: 10, fontWeight: '900' },
  profileAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.blueLight, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  bottomNav: { height: 70, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#FFFFFF' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIcon: { color: '#8793A7', fontSize: 18, fontWeight: '800' },
  navActive: { color: colors.blue },
  navLabel: { color: colors.muted, fontSize: 11, marginTop: 3 },
  navLabelActive: { color: colors.blue, fontWeight: '900' },
  badge: { color: colors.orange, fontSize: 10, fontWeight: '900' },
});
