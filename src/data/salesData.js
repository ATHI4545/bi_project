import { subDays, format } from 'date-fns';

// Tamil Nadu Districts and Taluks
export const tamilNaduData = {
  districts: [
    'Ariyalur',
    'Chengalpattu',
    'Chennai',
    'Coimbatore',
    'Cuddalore',
    'Dharmapuri',
    'Dindigul',
    'Erode',
    'Kallakurichi',
    'Kanchipuram',
    'Kanniyakumari',
    'Karur',
    'Krishnagiri',
    'Madurai',
    'Mayiladuthurai',
    'Nagapattinam',
    'Namakkal',
    'Nilgiris',
    'Perambalur',
    'Pudukkottai',
    'Ramanathapuram',
    'Ranipet',
    'Salem',
    'Sivagangai',
    'Tenkasi',
    'Thanjavur',
    'Theni',
    'Thoothukudi',
    'Tiruchirappalli',
    'Tirunelveli',
    'Tirupathur',
    'Tiruppur',
    'Tiruvallur',
    'Tiruvannamalai',
    'Tiruvarur',
    'Vellore',
    'Viluppuram',
    'Virudhunagar'
  ],
  
  taluksByDistrict: {
    'Ariyalur': ['Ariyalur', 'Andimadam', 'Sendurai', 'Udayarpalayam'],
    'Chengalpattu': ['Chengalpattu', 'Tambaram', 'Madurantakam', 'Pallavaram', 'Chitlapakkam', 'Cheyyur', 'Maduranthakam', 'Thiruporur', 'Vandalur'],
    'Chennai': ['Ambattur', 'Alandur', 'Sholinganallur', 'Perungudi', 'Madhavaram', 'Tondiarpet', 'Royapuram', 'Mambalam', 'Mylapore', 'Guindy', 'Saidapet', 'Valasaravakkam', 'Ayanavaram', 'Egmore', 'Fort-Tondiarpet'],
    'Coimbatore': ['Coimbatore North', 'Coimbatore South', 'Pollachi', 'Mettupalayam', 'Sulur', 'Valparai', 'Anaimalai', 'Kinathukadavu', 'Madukkarai', 'Perur'],
    'Cuddalore': ['Cuddalore', 'Chidambaram', 'Virudhachalam', 'Panruti', 'Kattumannarkoil', 'Kurinjipadi', 'Bhuvanagiri', 'Tittakudi', 'Veppur', 'Vriddhachalam'],
    'Dharmapuri': ['Dharmapuri', 'Palacode', 'Pennagaram', 'Harur', 'Karimangalam', 'Pappireddipatti', 'Morappur', 'Nallampalli'],
    'Dindigul': ['Dindigul', 'Palani', 'Oddanchatram', 'Vedasandur', 'Natham', 'Nilakottai', 'Kodaikanal', 'Athoor', 'Guziliamparai'],
    'Erode': ['Erode', 'Bhavani', 'Gobichettipalayam', 'Perundurai', 'Sathyamangalam', 'Anthiyur', 'Thalavadi', 'Kodumudi', 'Modakurichi', 'Nambiyur'],
    'Kallakurichi': ['Kallakurichi', 'Sankarapuram', 'Tirukoilur', 'Ulundurpet', 'Chinnaselam', 'Kalvarayan Hills', 'Thirunavalur', 'Rishivandiyam'],
    'Kanchipuram': ['Kanchipuram', 'Sriperumbudur', 'Uthiramerur', 'Walajabad', 'Kundrathur', 'Madurantakam', 'Tiruporur', 'Cheyyur', 'Kattankolathur'],
    'Kanniyakumari': ['Nagercoil', 'Padmanabhapuram', 'Kalkulam', 'Vilavancode', 'Agastheeswaram', 'Thovalai', 'Killiyoor', 'Thiruvattar'],
    'Karur': ['Karur', 'Aravakurichi', 'Kulithalai', 'Krishnarayapuram', 'Kadavur', 'Pugalur', 'Manmangalam'],
    'Krishnagiri': ['Krishnagiri', 'Hosur', 'Denkanikottai', 'Pochampalli', 'Uthangarai', 'Bargur', 'Anchetty', 'Shoolagiri', 'Thally', 'Veppanahalli'],
    'Madurai': ['Madurai North', 'Madurai South', 'Melur', 'Vadipatti', 'Usilampatti', 'Thirumangalam', 'Madurai East', 'Madurai West', 'Peraiyur', 'Kalligudi', 'Sedapatti', 'T. Kallupatti'],
    'Mayiladuthurai': ['Mayiladuthurai', 'Kuthalam', 'Sirkazhi', 'Tharangambadi', 'Kollidam'],
    'Nagapattinam': ['Nagapattinam', 'Kilvelur', 'Thirukkuvalai', 'Vedaranyam', 'Mayiladuthurai', 'Tharangambadi'],
    'Namakkal': ['Namakkal', 'Tiruchengode', 'Rasipuram', 'Paramathi Velur', 'Kolli Hills', 'Kumarapalayam', 'Mohanur', 'Senthamangalam', 'Vennandur'],
    'Nilgiris': ['Udhagamandalam', 'Coonoor', 'Kotagiri', 'Gudalur', 'Pandalur', 'Kundah'],
    'Perambalur': ['Perambalur', 'Kunnam', 'Veppanthattai', 'Alathur', 'Veppur'],
    'Pudukkottai': ['Pudukkottai', 'Aranthangi', 'Avudaiyarkoil', 'Gandarvakottai', 'Illuppur', 'Karambakudi', 'Kulathur', 'Manamelkudi', 'Ponnamaravathi', 'Thirumayam', 'Viralimalai', 'Alangudi'],
    'Ramanathapuram': ['Ramanathapuram', 'Rameswaram', 'Paramakudi', 'Mudukulathur', 'Thiruvadanai', 'Kamuthi', 'Kadaladi', 'Kilakarai', 'Nainarkoil'],
    'Ranipet': ['Ranipet', 'Arakkonam', 'Arcot', 'Nemili', 'Walajah'],
    'Salem': ['Salem', 'Attur', 'Mettur', 'Omalur', 'Sankagiri', 'Edappadi', 'Gangavalli', 'Kadaiyampatti', 'Pethanaickenpalayam', 'Vazhapadi', 'Yercaud', 'Salem West', 'Salem South'],
    'Sivagangai': ['Sivagangai', 'Karaikudi', 'Devakottai', 'Manamadurai', 'Ilayankudi', 'Tiruppuvanam', 'Singampunari', 'Tirupathur', 'Kalaiyarkovil'],
    'Tenkasi': ['Tenkasi', 'Shencottai', 'Alangulam', 'Kadayanallur', 'Sankarankovil', 'Sivagiri', 'Veerakeralampudur', 'Thiruvengadam'],
    'Thanjavur': ['Thanjavur', 'Kumbakonam', 'Pattukkottai', 'Papanasam', 'Orathanadu', 'Thiruvaiyaru', 'Peravurani', 'Budalur', 'Thiruvidaimarudur'],
    'Theni': ['Theni', 'Periyakulam', 'Uthamapalayam', 'Andipatti', 'Bodinayakkanur', 'Chinnamanur', 'Myladumparai'],
    'Thoothukudi': ['Thoothukudi', 'Kovilpatti', 'Ettayapuram', 'Vilathikulam', 'Tiruchendur', 'Srivaikuntam', 'Ottapidaram', 'Sathankulam', 'Kayathar'],
    'Tiruchirappalli': ['Tiruchirappalli West', 'Tiruchirappalli East', 'Srirangam', 'Lalgudi', 'Manapparai', 'Musiri', 'Thottiyam', 'Thuraiyur', 'Manachanallur', 'Marungapuri'],
    'Tirunelveli': ['Tirunelveli', 'Ambasamudram', 'Palayamkottai', 'Cheranmahadevi', 'Radhapuram', 'Nanguneri', 'Sankarankovil', 'Shencottai', 'Tenkasi', 'Manur', 'Valliyur'],
    'Tirupathur': ['Tirupathur', 'Ambur', 'Natrampalli', 'Vaniyambadi', 'Jolarpet'],
    'Tiruppur': ['Tiruppur', 'Avinashi', 'Dharapuram', 'Kangeyam', 'Udumalpet', 'Palladam', 'Madathukulam', 'Kundadam'],
    'Tiruvallur': ['Tiruvallur', 'Poonamallee', 'Avadi', 'Ambattur', 'Gummidipoondi', 'Pallipattu', 'Ponneri', 'Tiruttani', 'Uthukottai', 'R.K. Pet'],
    'Tiruvannamalai': ['Tiruvannamalai', 'Arani', 'Chengam', 'Polur', 'Vandavasi', 'Chetpet', 'Cheyyar', 'Jamunamarathur', 'Kalasapakkam', 'Kilpennathur', 'Peranamallur', 'Thandarampattu', 'Tiruvannamalai West'],
    'Tiruvarur': ['Tiruvarur', 'Mannargudi', 'Nannilam', 'Needamangalam', 'Thiruthuraipoondi', 'Valangaiman', 'Kodavasal', 'Kudavasal'],
    'Vellore': ['Vellore', 'Gudiyatham', 'Katpadi', 'Arcot', 'Ranipet', 'Arakkonam', 'Sholingur', 'Anaicut', 'K.V. Kuppam', 'Pernambut', 'Tirupathur', 'Vaniyambadi', 'Walajah'],
    'Viluppuram': ['Viluppuram', 'Tindivanam', 'Vanur', 'Vikravandi', 'Gingee', 'Kallakurichi', 'Sankarapuram', 'Tirukoilur', 'Ulundurpet', 'Marakkanam', 'Melmalaiyanur', 'Kandachipuram'],
    'Virudhunagar': ['Virudhunagar', 'Sivakasi', 'Srivilliputtur', 'Rajapalayam', 'Aruppukkottai', 'Sattur', 'Tiruchuli', 'Kariapatti', 'Vembakottai', 'Watrap']
  }
};

// Generate sales data for the past 90 days (in INR)
const generateHistoricalData = () => {
  const data = [];
  
  for (let i = 89; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const baseAmount = 3500000 + Math.random() * 1500000; // 35-50 lakhs base
    const trend = (90 - i) * 25000; // Upward trend
    const seasonality = Math.sin((90 - i) / 10) * 500000;
    const noise = (Math.random() - 0.5) * 800000;
    
    data.push({
      date: format(date, 'yyyy-MM-dd'),
      sales: Math.round(baseAmount + trend + seasonality + noise),
      transactions: Math.round(3500 + Math.random() * 1500),
      customers: Math.round(3000 + Math.random() * 1200),
    });
  }
  
  return data;
};

// Generate future predictions for next 30 days (in INR)
const generatePredictions = (historicalData) => {
  const predictions = [];
  const lastSales = historicalData[historicalData.length - 1].sales;
  
  for (let i = 1; i <= 30; i++) {
    const date = subDays(new Date(), -i);
    const trend = i * 30000; // Continue upward trend
    const seasonality = Math.sin(i / 10) * 500000;
    const predicted = lastSales + trend + seasonality;
    
    predictions.push({
      date: format(date, 'yyyy-MM-dd'),
      predictedSales: Math.round(predicted),
      confidence: 95 - i * 0.5, // Decreasing confidence over time
    });
  }
  
  return predictions;
};

// Category-wise sales distribution (in INR)
export const categoryData = [
  { category: 'Groceries & Staples', sales: 95000000, percentage: 32.0, growth: 8.7 },
  { category: 'Fresh Produce & Vegetables', sales: 85000000, percentage: 28.5, growth: 12.3 },
  { category: 'Dairy & Milk Products', sales: 55000000, percentage: 18.5, growth: 15.2 },
  { category: 'Beverages & Soft Drinks', sales: 43000000, percentage: 14.5, growth: 6.8 },
  { category: 'Snacks & Instant Foods', sales: 19500000, percentage: 6.5, growth: 18.5 },
];

// Product-wise detailed analysis (in INR)
export const productData = [
  { 
    product: 'Ponni Rice 25kg (TN)', 
    category: 'Groceries & Staples',
    sales: 28500000, 
    units: 95000,
    avgPrice: 300,
    growth: 9.2,
    topDistrict: 'Thanjavur'
  },
  { 
    product: 'Atta Wheat Flour 10kg', 
    category: 'Groceries & Staples',
    sales: 19200000, 
    units: 120000,
    avgPrice: 160,
    growth: 7.5,
    topDistrict: 'Chennai'
  },
  { 
    product: 'Sunflower Oil 5L', 
    category: 'Groceries & Staples',
    sales: 21000000, 
    units: 70000,
    avgPrice: 300,
    growth: 6.8,
    topDistrict: 'Coimbatore'
  },
  { 
    product: 'Onions (per kg)', 
    category: 'Fresh Produce & Vegetables',
    sales: 18500000, 
    units: 617000,
    avgPrice: 30,
    growth: 15.2,
    topDistrict: 'Salem'
  },
  { 
    product: 'Tomatoes (per kg)', 
    category: 'Fresh Produce & Vegetables',
    sales: 16200000, 
    units: 540000,
    avgPrice: 30,
    growth: 12.8,
    topDistrict: 'Madurai'
  },
  { 
    product: 'Potatoes (per kg)', 
    category: 'Fresh Produce & Vegetables',
    sales: 14800000, 
    units: 740000,
    avgPrice: 20,
    growth: 8.5,
    topDistrict: 'Coimbatore'
  },
  { 
    product: 'Aavin Milk 500ml', 
    category: 'Dairy & Milk Products',
    sales: 22000000, 
    units: 880000,
    avgPrice: 25,
    growth: 18.2,
    topDistrict: 'Chennai'
  },
  { 
    product: 'Curd 500gm', 
    category: 'Dairy & Milk Products',
    sales: 15000000, 
    units: 500000,
    avgPrice: 30,
    growth: 14.5,
    topDistrict: 'Madurai'
  },
  { 
    product: 'Amul Butter 100gm', 
    category: 'Dairy & Milk Products',
    sales: 9500000, 
    units: 190000,
    avgPrice: 50,
    growth: 11.2,
    topDistrict: 'Chennai'
  },
  { 
    product: 'Tata Tea Gold 1kg', 
    category: 'Beverages & Soft Drinks',
    sales: 16000000, 
    units: 320000,
    avgPrice: 50,
    growth: 7.8,
    topDistrict: 'Coimbatore'
  },
  { 
    product: 'Coca Cola 2L', 
    category: 'Beverages & Soft Drinks',
    sales: 12500000, 
    units: 139000,
    avgPrice: 90,
    growth: 5.2,
    topDistrict: 'Chennai'
  },
  { 
    product: 'Lays Chips 100gm', 
    category: 'Snacks & Instant Foods',
    sales: 8500000, 
    units: 425000,
    avgPrice: 20,
    growth: 22.5,
    topDistrict: 'Chennai'
  },
  { 
    product: 'Maggi Noodles 280gm', 
    category: 'Snacks & Instant Foods',
    sales: 7200000, 
    units: 180000,
    avgPrice: 40,
    growth: 16.8,
    topDistrict: 'Coimbatore'
  },
  { 
    product: 'Parle-G Biscuits 1kg', 
    category: 'Snacks & Instant Foods',
    sales: 3800000, 
    units: 76000,
    avgPrice: 50,
    growth: 12.3,
    topDistrict: 'Madurai'
  },
];

// District and Taluk-wise performance (in INR)
export const branchData = [
  { 
    branch: 'Chennai - Ambattur', 
    district: 'Chennai',
    taluk: 'Ambattur',
    sales: 125000000, 
    transactions: 52000,
    avgTicket: 2404,
    growth: 10.2,
  },
  { 
    branch: 'Chennai - Sholinganallur', 
    district: 'Chennai',
    taluk: 'Sholinganallur',
    sales: 98000000, 
    transactions: 41000,
    avgTicket: 2390,
    growth: 8.5,
  },
  { 
    branch: 'Coimbatore - Pollachi', 
    district: 'Coimbatore',
    taluk: 'Pollachi',
    sales: 87000000, 
    transactions: 38000,
    avgTicket: 2289,
    growth: 15.8,
  },
  { 
    branch: 'Coimbatore - Mettupalayam', 
    district: 'Coimbatore',
    taluk: 'Mettupalayam',
    sales: 72000000, 
    transactions: 31000,
    avgTicket: 2323,
    growth: 11.5,
  },
  { 
    branch: 'Madurai - Melur', 
    district: 'Madurai',
    taluk: 'Melur',
    sales: 78000000, 
    transactions: 35000,
    avgTicket: 2229,
    growth: 12.5,
  },
  { 
    branch: 'Madurai - Madurai South', 
    district: 'Madurai',
    taluk: 'Madurai South',
    sales: 68000000, 
    transactions: 29000,
    avgTicket: 2345,
    growth: 9.8,
  },
  { 
    branch: 'Salem - Attur', 
    district: 'Salem',
    taluk: 'Attur',
    sales: 65000000, 
    transactions: 28000,
    avgTicket: 2321,
    growth: 9.8,
  },
  { 
    branch: 'Erode - Bhavani', 
    district: 'Erode',
    taluk: 'Bhavani',
    sales: 72000000, 
    transactions: 31000,
    avgTicket: 2323,
    growth: 11.3,
  },
  { 
    branch: 'Tiruppur - Avinashi', 
    district: 'Tiruppur',
    taluk: 'Avinashi',
    sales: 69000000, 
    transactions: 29000,
    avgTicket: 2379,
    growth: 13.2,
  },
  { 
    branch: 'Vellore - Katpadi', 
    district: 'Vellore',
    taluk: 'Katpadi',
    sales: 58000000, 
    transactions: 24000,
    avgTicket: 2417,
    growth: 7.5,
  },
  { 
    branch: 'Tiruchirappalli - Srirangam', 
    district: 'Tiruchirappalli',
    taluk: 'Srirangam',
    sales: 63000000, 
    transactions: 27000,
    avgTicket: 2333,
    growth: 10.8,
  },
  { 
    branch: 'Thanjavur - Kumbakonam', 
    district: 'Thanjavur',
    taluk: 'Kumbakonam',
    sales: 54000000, 
    transactions: 23000,
    avgTicket: 2348,
    growth: 8.2,
  },
  { 
    branch: 'Tirunelveli - Palayamkottai', 
    district: 'Tirunelveli',
    taluk: 'Palayamkottai',
    sales: 49000000, 
    transactions: 21000,
    avgTicket: 2333,
    growth: 14.5,
  },
  { 
    branch: 'Dindigul - Palani', 
    district: 'Dindigul',
    taluk: 'Palani',
    sales: 46000000, 
    transactions: 19500,
    avgTicket: 2359,
    growth: 12.1,
  },
  { 
    branch: 'Krishnagiri - Hosur', 
    district: 'Krishnagiri',
    taluk: 'Hosur',
    sales: 56000000, 
    transactions: 24000,
    avgTicket: 2333,
    growth: 16.2,
  },
  { 
    branch: 'Virudhunagar - Sivakasi', 
    district: 'Virudhunagar',
    taluk: 'Sivakasi',
    sales: 42000000, 
    transactions: 18000,
    avgTicket: 2333,
    growth: 9.5,
  },
  { 
    branch: 'Kanchipuram - Sriperumbudur', 
    district: 'Kanchipuram',
    taluk: 'Sriperumbudur',
    sales: 48000000, 
    transactions: 20500,
    avgTicket: 2341,
    growth: 11.8,
  },
  { 
    branch: 'Chengalpattu - Tambaram', 
    district: 'Chengalpattu',
    taluk: 'Tambaram',
    sales: 59000000, 
    transactions: 25000,
    avgTicket: 2360,
    growth: 13.6,
  },
];

// Time-based analysis (Hourly patterns in INR)
export const hourlyData = [
  { hour: '8 AM', sales: 280000 },
  { hour: '9 AM', sales: 420000 },
  { hour: '10 AM', sales: 580000 },
  { hour: '11 AM', sales: 750000 },
  { hour: '12 PM', sales: 1050000 },
  { hour: '1 PM', sales: 980000 },
  { hour: '2 PM', sales: 890000 },
  { hour: '3 PM', sales: 820000 },
  { hour: '4 PM', sales: 930000 },
  { hour: '5 PM', sales: 1120000 },
  { hour: '6 PM', sales: 1210000 },
  { hour: '7 PM', sales: 890000 },
  { hour: '8 PM', sales: 580000 },
];

// Weekly comparison (in INR)
export const weeklyData = [
  { week: 'Week 1', actual: 159600000, target: 152000000 },
  { week: 'Week 2', actual: 168800000, target: 159000000 },
  { week: 'Week 3', actual: 162900000, target: 164000000 },
  { week: 'Week 4', actual: 175700000, target: 168500000 },
];

export const historicalData = generateHistoricalData();
export const predictedData = generatePredictions(historicalData);

// KPI Summary (in INR)
export const kpiData = {
  totalSales: 652000000, // 65.2 Crores
  totalTransactions: 278000,
  averageTicket: 2345,
  growthRate: 11.5,
  topCategory: 'Groceries & Staples',
  topBranch: 'Chennai - Ambattur',
  topDistrict: 'Chennai',
  customerSatisfaction: 4.6,
  inventoryTurnover: 8.2,
};
