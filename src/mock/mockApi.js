// Comprehensive Mock API Adapter for NextGen Demo (User + Admin + Auth)
// Intercepts all axiosInstance and global axios requests so the app works
// completely standalone on Vercel with any email/password login.

const now = new Date();
const daysAgo = (d) => new Date(now.getTime() - d * 86400000).toISOString();

const MOCK_USER = {
  id: 1,
  username: "NG1001",
  fullname: "Alex Mercer",
  email: "demo@nextgen.com",
  phone: "+1 555-0194",
  wallet_address: "0x71C7656EC7ab88b098defB751B7401B5f6d89A4E",
  bep20: "0x71C7656EC7ab88b098defB751B7401B5f6d89A4E",
  refferal_code: "NG1001",
  reffer_by: "NG1000",
  is_active: "active",
  status: "unblock",
  verify_status: "verified",
  role: "user",
  active_plan: 5000,
  plan_id: 2,
  working: 1480.5,
  non_working: 920.75,
  roi_income: 920.75,
  reward: 650.0,
  principle: 5000.0,
  business: 5000.0,
  total_income: 3051.25,
  direct_income: 520.0,
  level_income: 410.5,
  salary: 300.0,
  cto: 250.0,
  rank: "Silver Achiever",
  rank_id: 2,
  created_at: daysAgo(45),
};

const MOCK_ADMIN = {
  id: 99,
  username: "NextGenAdmin",
  fullname: "NextGen Administrator",
  email: "admin@nextgen.com",
  role: "admin",
  wallet_address: "0x9A8f21B4C6D8E0F1234567890ABCDEF123456789",
  created_at: daysAgo(120),
};

const MOCK_USERS = [
  MOCK_USER,
  {
    id: 2,
    username: "NG1002",
    fullname: "Elena Rostova",
    email: "elena@nextgen.com",
    phone: "+44 7700 900123",
    wallet_address: "0x3B9F12A4E8C0123456789ABCDEF0123456789ABC",
    refferal_code: "NG1002",
    reffer_by: "NG1001",
    is_active: "active",
    status: "unblock",
    verify_status: "verified",
    active_plan: 10000,
    working: 2450.0,
    non_working: 1850.0,
    reward: 1200.0,
    principle: 10000,
    business: 10000,
    rank: "Gold Achiever",
    created_at: daysAgo(3),
  },
  {
    id: 3,
    username: "NG1003",
    fullname: "Marcus Vance",
    email: "marcus@nextgen.com",
    phone: "+1 555-0142",
    wallet_address: "0x8F4D91E2A7B6543210FEDCBA9876543210FEDCBA",
    refferal_code: "NG1003",
    reffer_by: "NG1001",
    is_active: "active",
    status: "unblock",
    verify_status: "verified",
    active_plan: 2500,
    working: 420.0,
    non_working: 310.5,
    reward: 150.0,
    principle: 2500,
    business: 2500,
    rank: "Starter",
    created_at: daysAgo(6),
  },
  {
    id: 4,
    username: "NG1004",
    fullname: "Sophia Chen",
    email: "sophia@nextgen.com",
    phone: "+65 9123 4567",
    wallet_address: "0x5E2A77B9C1D234567890ABCDEF1234567890ABCD",
    refferal_code: "NG1004",
    reffer_by: "NG1002",
    is_active: "active",
    status: "unblock",
    verify_status: "verified",
    active_plan: 25000,
    working: 6120.0,
    non_working: 4400.0,
    reward: 3200.0,
    principle: 25000,
    business: 25000,
    rank: "Platinum Achiever",
    created_at: daysAgo(10),
  },
  {
    id: 5,
    username: "NG1005",
    fullname: "Liam O'Connor",
    email: "liam@nextgen.com",
    phone: "+353 87 123 4567",
    wallet_address: "0x1D4C88E5F9A0123456789ABCDEF0123456789DEF",
    refferal_code: "NG1005",
    reffer_by: "NG1001",
    is_active: "inactive",
    status: "unblock",
    verify_status: "pending",
    active_plan: 0,
    working: 0,
    non_working: 0,
    reward: 0,
    principle: 0,
    business: 0,
    rank: "None",
    created_at: daysAgo(1),
  },
];

const MOCK_PLANS = [
  {
    id: 1,
    name: "Starter Growth Plan",
    monthly_price: 500,
    min_amount: 100,
    max_amount: 2499,
    ROI_day: 0.5,
    ROI_overall: 200,
    Sponser_bonus: 5,
    duration_days: 400,
    status: "active",
    description: "Entry-level quantitative crypto asset strategy",
    created_at: daysAgo(90),
  },
  {
    id: 2,
    name: "Pro Quant Plan",
    monthly_price: 5000,
    min_amount: 2500,
    max_amount: 14999,
    ROI_day: 0.75,
    ROI_overall: 250,
    Sponser_bonus: 7,
    duration_days: 334,
    status: "active",
    description: "Multi-exchange arbitrage & automated liquidity yield",
    created_at: daysAgo(90),
  },
  {
    id: 3,
    name: "Elite Institutional Plan",
    monthly_price: 15000,
    min_amount: 15000,
    max_amount: 100000,
    ROI_day: 1.0,
    ROI_overall: 300,
    Sponser_bonus: 10,
    duration_days: 300,
    status: "active",
    description: "Institutional-grade algorithmic asset management",
    created_at: daysAgo(90),
  },
];

const MOCK_TOKENS = [
  {
    id: 1,
    name: "NextGen Utility Token",
    symbol: "MW",
    price: 0.25,
    price_in_usd: 0.25,
    total_supply: 27000000,
    circulating_supply: 8500000,
    contract_address: "0x0000000000000000000000000000000000000000",
    network: "BSC (BEP-20)",
    status: "active",
  },
];

const MOCK_DEPOSITS = [
  {
    id: 101,
    user_id: 1,
    username: "NG1001",
    email: "demo@nextgen.com",
    amount: 5000,
    amount_in_tokens: 20000,
    currency: "USDT",
    network: "BEP20",
    hash: "0x9a1b2c3d4e5f67890abcdef1234567890abcdef1234567890abcdef12345678",
    status: "complete",
    created_at: daysAgo(25),
  },
  {
    id: 102,
    user_id: 2,
    username: "NG1002",
    email: "elena@nextgen.com",
    amount: 10000,
    amount_in_tokens: 40000,
    currency: "USDT",
    network: "BEP20",
    hash: "0x7c8d9e0f1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef12",
    status: "complete",
    created_at: daysAgo(12),
  },
  {
    id: 103,
    user_id: 3,
    username: "NG1003",
    email: "marcus@nextgen.com",
    amount: 2500,
    amount_in_tokens: 10000,
    currency: "MW",
    network: "BEP20",
    hash: "0x4e5f6a7b8c9d0e1f2a3b4c5d6e7f890123456789abcdef0123456789abcdef01",
    status: "pending",
    created_at: daysAgo(1),
  },
  {
    id: 104,
    user_id: 4,
    username: "NG1004",
    email: "sophia@nextgen.com",
    amount: 25000,
    amount_in_tokens: 100000,
    currency: "USDT",
    network: "BEP20",
    hash: "0x1f2e3d4c5b6a79808192a3b4c5d6e7f890123456789abcdef0123456789abcde",
    status: "complete",
    created_at: daysAgo(8),
  },
];

const MOCK_WITHDRAWALS = [
  {
    id: 201,
    user_id: 1,
    username: "NG1001",
    email: "demo@nextgen.com",
    amount: 450,
    amount_in_tokens: 1800,
    admin_fee: 22.5,
    net_amount: 427.5,
    type: "roi",
    wallet_address: "0x71C7656EC7ab88b098defB751B7401B5f6d89A4E",
    status: "complete",
    created_at: daysAgo(5),
  },
  {
    id: 202,
    user_id: 1,
    username: "NG1001",
    email: "demo@nextgen.com",
    amount: 300,
    amount_in_tokens: 1200,
    admin_fee: 15,
    net_amount: 285,
    type: "working",
    wallet_address: "0x71C7656EC7ab88b098defB751B7401B5f6d89A4E",
    status: "pending",
    created_at: daysAgo(1),
  },
  {
    id: 203,
    user_id: 2,
    username: "NG1002",
    email: "elena@nextgen.com",
    amount: 1200,
    amount_in_tokens: 4800,
    admin_fee: 60,
    net_amount: 1140,
    type: "roi",
    wallet_address: "0x3B9F12A4E8C0123456789ABCDEF0123456789ABC",
    status: "complete",
    created_at: daysAgo(3),
  },
  {
    id: 204,
    user_id: 4,
    username: "NG1004",
    email: "sophia@nextgen.com",
    amount: 2500,
    amount_in_tokens: 10000,
    admin_fee: 125,
    net_amount: 2375,
    type: "working",
    wallet_address: "0x5E2A77B9C1D234567890ABCDEF1234567890ABCD",
    status: "pending",
    created_at: daysAgo(0),
  },
];

const MOCK_TRANSACTIONS = [
  {
    id: 301,
    transaction_id: "TXN-NG-90301",
    user_id: 1,
    username: "NG1001",
    from_username: "NG1001",
    to_username: "NG1001",
    type: "roi",
    source: "Pro Quant Plan",
    amount: 37.5,
    percentage: 0.75,
    level: 1,
    status: "settled",
    description: "Daily Quant ROI",
    created_at: daysAgo(0),
  },
  {
    id: 302,
    transaction_id: "TXN-NG-90302",
    user_id: 1,
    username: "NG1001",
    from_username: "NG1002",
    to_username: "NG1001",
    type: "referral",
    source: "Direct Sponsor Bonus",
    amount: 250.0,
    percentage: 5,
    level: 1,
    status: "settled",
    description: "Direct Sponsor Bonus (NG1002)",
    created_at: daysAgo(2),
  },
  {
    id: 303,
    transaction_id: "TXN-NG-90303",
    user_id: 1,
    username: "NG1001",
    from_username: "NG1004",
    to_username: "NG1001",
    type: "overriding",
    source: "Level 2 Overriding",
    amount: 115.0,
    percentage: 3,
    level: 2,
    status: "settled",
    description: "Level 2 Overriding Income",
    created_at: daysAgo(4),
  },
  {
    id: 304,
    transaction_id: "TXN-NG-90304",
    user_id: 2,
    username: "NG1002",
    from_username: "NG1002",
    to_username: "NG1001",
    type: "deposit",
    source: "Pro Quant Plan",
    amount: 10000.0,
    percentage: 0,
    level: 1,
    status: "settled",
    description: "Pro Quant Plan Activation",
    created_at: daysAgo(6),
  },
  {
    id: 305,
    transaction_id: "TXN-NG-90305",
    user_id: 4,
    username: "NG1004",
    from_username: "NG1004",
    to_username: "NG1001",
    type: "reward",
    source: "Silver Achiever",
    amount: 500.0,
    percentage: 0,
    level: 1,
    status: "settled",
    description: "Silver Achiever Milestone",
    created_at: daysAgo(7),
  },
  {
    id: 306,
    transaction_id: "TXN-NG-90306",
    user_id: 1,
    username: "NG1001",
    from_username: "Global Pool",
    to_username: "NG1001",
    type: "gto",
    source: "Global Turnover",
    amount: 180.0,
    percentage: 2,
    level: 1,
    status: "settled",
    description: "Global Turnover Bonus",
    created_at: daysAgo(9),
  },
  {
    id: 307,
    transaction_id: "TXN-NG-90307",
    user_id: 1,
    username: "NG1001",
    from_username: "Team Pool",
    to_username: "NG1001",
    type: "turnover",
    source: "Self Team Turnover",
    amount: 95.0,
    percentage: 1.5,
    level: 1,
    status: "settled",
    description: "Self Team Turnover",
    created_at: daysAgo(11),
  },
];

const MOCK_INVESTMENTS = [
  {
    id: 401,
    stake_id: 1001,
    user_id: 1,
    plan_id: 2,
    plan_name: "Pro Quant Plan",
    invested_amount: 5000,
    amount: 5000,
    daily_roi: 0.75,
    total_earned: 920.75,
    status: "active",
    created_at: daysAgo(25),
  },
];

const MOCK_REWARDS = [
  { id: 1, title: "Bronze Starter", target_business: 2500, reward_amount: 100, status: "claimed", achieved: true, is_active: 0, is_completed: 1 },
  { id: 2, title: "Silver Achiever", target_business: 10000, reward_amount: 500, status: "claimed", achieved: true, is_active: 0, is_completed: 1 },
  { id: 3, title: "Gold Executive", target_business: 25000, reward_amount: 1500, status: "unlocked", achieved: false, is_active: 1, is_completed: 0 },
  { id: 4, title: "Platinum Director", target_business: 100000, reward_amount: 5000, status: "locked", achieved: false, is_active: 1, is_completed: 0 },
];

const MOCK_RANKS = [
  { id: 1, name: "Bronze", min_business: 2500, reward: 100, achieved: true },
  { id: 2, name: "Silver", min_business: 10000, reward: 500, achieved: true },
  { id: 3, name: "Gold", min_business: 25000, reward: 1500, achieved: false },
  { id: 4, name: "Platinum", min_business: 100000, reward: 5000, achieved: false },
];

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    title: "Welcome to NextGen",
    message: "Your NextGen Crypto Asset Management demo account is active.",
    type: "info",
    seen: false,
    created_at: daysAgo(1),
  },
  {
    id: 2,
    title: "Daily ROI Credited",
    message: "$37.50 USD ROI has been credited to your account.",
    type: "success",
    seen: true,
    created_at: daysAgo(2),
  },
];

const MOCK_TICKETS = [
  {
    id: 501,
    user_id: 1,
    username: "NG1001",
    subject: "Plan Upgrade Inquiry",
    message: "How do I upgrade from Pro Quant to Elite Institutional?",
    status: "open",
    priority: "medium",
    created_at: daysAgo(2),
  },
];

const MOCK_REFERRAL_TREE = [
  {
    ...MOCK_USERS[0],
    children: [
      { ...MOCK_USERS[1], children: [MOCK_USERS[3]] },
      MOCK_USERS[2],
      MOCK_USERS[4],
    ],
  },
];

function parseBody(data) {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function getMockResponse(config) {
  const rawUrl = (config.url || "").trim();
  const method = (config.method || "get").toLowerCase();
  const body = parseBody(config.data);

  // Normalize path without protocol/host/api prefix
  const cleanPath = rawUrl
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/api\/v1/i, "")
    .split("?")[0]
    .toLowerCase();

  // ---- AUTH ----
  if (cleanPath.includes("/auth/adminsignin") || cleanPath.includes("/auth/admin-wallet-signin")) {
    const email = body.email || body.username || MOCK_ADMIN.email;
    const admin = { ...MOCK_ADMIN, email, username: email.includes("@") ? email.split("@")[0] : email };
    return {
      success: true,
      message: "Admin login successful (Demo Mode)",
      token: "demo-admin-token-nextgen",
      expireAt: Date.now() + 24 * 60 * 60 * 1000,
      admin,
    };
  }

  if (
    cleanPath.includes("/auth/signin") ||
    cleanPath.includes("/auth/wallet-signin") ||
    cleanPath.includes("/auth/register")
  ) {
    const email = body.email || body.username || MOCK_USER.email;
    const user = {
      ...MOCK_USER,
      email,
      username: body.username || (email.includes("@") ? email.split("@")[0].toUpperCase() : email),
      fullname: body.fullname || MOCK_USER.fullname,
    };
    localStorage.setItem("demoUserEmail", user.email);
    localStorage.setItem("demoUserName", user.username);
    return {
      success: true,
      message: "Login successful (Demo Mode)",
      token: "demo-user-token-nextgen",
      expireAt: Date.now() + 24 * 60 * 60 * 1000,
      auth: user,
    };
  }

  if (cleanPath.includes("/auth/signout")) {
    return { success: true, message: "Signed out successfully" };
  }

  if (cleanPath.includes("/auth/")) {
    return { success: true, message: "Verified (Demo Mode)" };
  }

  // ---- ADMIN DASHBOARD ----
  if (cleanPath.includes("/admin/dashboard")) {
    return {
      success: true,
      data: {
        financialStats: {
          totalDeposits: 42500.0,
          totalDepositsCount: 18,
          totalDepositsTokens: 170000.0,
          pendingDeposits: 2500.0,
          pendingDepositsCount: 1,
          pendingDepositsTokens: 10000.0,
          totalWithdrawals: 11450.0,
          totalWithdrawalsCount: 9,
          totalWithdrawalsTokens: 45800.0,
          totalAdminFee: 572.5,
          totalNetAmount: 10877.5,
          pendingWithdrawals: 2800.0,
          pendingWithdrawalsCount: 2,
          pendingWithdrawalsTokens: 11200.0,
          pendingAdminFee: 140.0,
          pendingNetAmount: 2660.0,
        },
        userStats: {
          totalUsers: 148,
          activeUsers: 112,
          inactiveUsers: 36,
          verifiedUsers: 134,
          bannedUsers: 0,
        },
        investmentStats: {
          total: 42500.0,
          count: 24,
        },
        planStats: [
          { id: 1, name: "Starter Growth Plan", users: 54, total_invested: 12500, investment_count: 61 },
          { id: 2, name: "Pro Quant Plan", users: 42, total_invested: 15000, investment_count: 48 },
          { id: 3, name: "Elite Institutional Plan", users: 16, total_invested: 15000, investment_count: 19 },
        ],
        transactionStats: {
          todayTransactions: [
            { type: "deposits", count: 4, amount: 7500 },
            { type: "withdrawals", count: 2, amount: 1650 },
            { type: "roi", count: 86, amount: 940.5 },
          ],
          topTransactions: MOCK_TRANSACTIONS.slice(0, 5),
        },
        recentActivity: MOCK_USERS.slice(0, 5),
      },
    };
  }

  // ---- USERS ----
  if (cleanPath.includes("/users/account")) {
    const savedEmail = localStorage.getItem("demoUserEmail") || MOCK_USER.email;
    const savedName = localStorage.getItem("demoUserName") || MOCK_USER.username;
    return {
      success: true,
      singleuser: { ...MOCK_USER, email: savedEmail, username: savedName },
    };
  }
  if (cleanPath.includes("/users/investments/my")) {
    return { success: true, myinvestments: MOCK_INVESTMENTS };
  }
  if (cleanPath.includes("/users/list")) {
    return {
      success: true,
      allusers: MOCK_USERS,
      totalUsers: MOCK_USERS.length,
      totalPages: 1,
      currentPage: 1,
    };
  }
  if (cleanPath.includes("/users/non/users")) {
    return { success: true, allnonusers: MOCK_USERS.filter((u) => u.is_active !== "active") };
  }
  if (cleanPath.includes("/users/rewards")) {
    return { success: true, allrewards: MOCK_REWARDS };
  }
  if (cleanPath.includes("/users/get/defaulterreward")) {
    return { success: true, userrewardnotification: [] };
  }
  if (cleanPath.match(/\/users\/\d+$/)) {
    return { success: true, singleuser: MOCK_USER, user: MOCK_USER };
  }
  if (cleanPath === "/users" || cleanPath.startsWith("/users?")) {
    return { success: true, emailuser: MOCK_USER, allusers: MOCK_USERS };
  }

  // ---- TOKENS ----
  if (cleanPath.includes("/tokens")) {
    return { success: true, tokens: MOCK_TOKENS, data: MOCK_TOKENS };
  }

  // ---- PLANS ----
  if (cleanPath.includes("/plans/list")) {
    return { success: true, allplans: MOCK_PLANS };
  }
  if (cleanPath.match(/\/plans\/\d+$/)) {
    return { success: true, singleplan: MOCK_PLANS[0] };
  }

  // ---- DEPOSITS ----
  if (cleanPath.includes("/deposite/list") || cleanPath.includes("/deposite/my")) {
    return { success: true, alldeposite: MOCK_DEPOSITS, singleDeposite: MOCK_DEPOSITS };
  }

  // ---- WITHDRAWALS ----
  if (cleanPath.includes("/withdrawalrequest/upline-transactions")) {
    return { success: true, uplineTransactions: MOCK_TRANSACTIONS };
  }
  if (cleanPath.includes("/withdrawalrequest/list") || cleanPath.includes("/withdrawalrequest/by")) {
    return {
      success: true,
      allwithdrawal: MOCK_WITHDRAWALS,
      singleWithdrawal: MOCK_WITHDRAWALS,
    };
  }
  if (cleanPath.includes("/staking/claim")) {
    return { success: true, claims: MOCK_WITHDRAWALS, message: "Claim processed (Demo Mode)" };
  }

  // ---- TRANSACTIONS (/tr/...) ----
  if (cleanPath.includes("/tr/")) {
    return {
      success: true,
      alltransaction: MOCK_TRANSACTIONS,
      transactions: MOCK_TRANSACTIONS,
      transaction: MOCK_TRANSACTIONS,
      data: MOCK_TRANSACTIONS,
      user: MOCK_USER,
      totalPages: 1,
      currentPage: 1,
      pagination: { total: MOCK_TRANSACTIONS.length, page: 1, limit: 10, totalPages: 1 },
    };
  }

  // ---- RANKS & DIFFERENCE ----
  if (
    cleanPath.includes("/rank/difference-referral-transactions") ||
    cleanPath.includes("/rank/difference-overriding-transactions")
  ) {
    return {
      success: true,
      data: MOCK_TRANSACTIONS,
      pagination: { total: MOCK_TRANSACTIONS.length, page: 1, limit: 10, totalPages: 1 },
    };
  }
  if (cleanPath.includes("/rank/monthly-bonus") || cleanPath.includes("/rank/achiever-batches")) {
    return {
      success: true,
      data: MOCK_USERS.slice(0, 3),
    };
  }
  if (cleanPath.includes("/rank/all")) {
    return {
      success: true,
      data: MOCK_RANKS,
      ranks: MOCK_RANKS,
    };
  }
  if (cleanPath.includes("/rank")) {
    return {
      success: true,
      data: {
        currentRank: MOCK_RANKS[1],
        ranks: MOCK_RANKS,
        totalBusiness: 18500,
        nextRank: MOCK_RANKS[2],
      },
      ranks: MOCK_RANKS,
    };
  }

  // ---- REWARDS ----
  if (cleanPath.includes("/rewards/user/business")) {
    return {
      success: true,
      data: {
        totalBusiness: 18500,
        legs: [
          { leg: "Leg 1", business: 10000, achieved: true },
          { leg: "Leg 2", business: 5500, achieved: true },
          { leg: "Leg 3", business: 3000, achieved: false },
        ],
      },
    };
  }
  if (cleanPath.match(/\/rewards\/user\/\d+/)) {
    return MOCK_REWARDS;
  }
  if (cleanPath.includes("/rewards") || cleanPath.includes("/reward/")) {
    return {
      success: true,
      data: MOCK_REWARDS,
      rewards: MOCK_REWARDS,
      transactions: MOCK_TRANSACTIONS,
    };
  }

  // ---- SALARY ----
  if (cleanPath.includes("/salary/")) {
    return {
      success: true,
      data: MOCK_TRANSACTIONS,
      transactions: MOCK_TRANSACTIONS,
      stats: { total: 1200, today: 45 },
    };
  }

  // ---- REFERRAL ----
  if (cleanPath.includes("/referral")) {
    return {
      success: true,
      referralTree: MOCK_REFERRAL_TREE,
      treeData: MOCK_REFERRAL_TREE,
      data: MOCK_USERS.slice(1),
    };
  }

  // ---- NOTIFICATIONS ----
  if (cleanPath.includes("/notifications")) {
    return {
      success: true,
      notifications: MOCK_NOTIFICATIONS,
      homenotifications: MOCK_NOTIFICATIONS,
      banner: null,
    };
  }

  // ---- TICKETS ----
  if (cleanPath.includes("/tickets")) {
    return {
      success: true,
      tickets: MOCK_TICKETS,
      ticket: MOCK_TICKETS[0],
      responses: [
        { id: 1, sender: "admin", message: "You can upgrade directly from the Investment Plans page!", created_at: daysAgo(1) },
      ],
    };
  }

  // ---- TOPUP / TRANSFER / BONUS / ACHIEVERS / CTO / SETTINGS / CODES ----
  if (cleanPath.includes("/topup")) {
    return { success: true, alltopup: MOCK_INVESTMENTS, singletopup: MOCK_INVESTMENTS[0] };
  }
  if (cleanPath.includes("/transfer")) {
    return { success: true, alltransfer: MOCK_TRANSACTIONS, message: "Transfer completed (Demo Mode)" };
  }
  if (cleanPath.includes("/achivers")) {
    return { success: true, allachivers: MOCK_USERS.slice(0, 3) };
  }
  if (cleanPath.includes("/actplans")) {
    return { success: true, allactplans: MOCK_PLANS };
  }
  if (cleanPath.includes("/cto")) {
    return { success: true, allcto: MOCK_TRANSACTIONS };
  }

  // ---- GENERIC FALLBACK ----
  if (method === "get") {
    return { success: true, data: [], list: [], results: [] };
  }
  return { success: true, message: "Action completed (Demo Mode)" };
}

export function createMockAdapter() {
  return async (config) => {
    const data = getMockResponse(config);
    return {
      data,
      status: 200,
      statusText: "OK",
      headers: { "content-type": "application/json" },
      config,
      request: {},
    };
  };
}
