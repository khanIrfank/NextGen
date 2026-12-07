// import {
//   LayoutDashboard,
//   HandCoins,
//   Blocks,
//   List,
//   Handshake,
//   DollarSign,
//   Wallet,
//   Trophy,
//   Bell,
//   Users,
//   ChartCandlestick,
//   Flag,
//   Flame,
//   ListChecks,
//   TreePalm,
//   ArrowUp,
//   Ticket,
//   TrendingDown,
//   Layers,
//   // New icons added for better visual context
//   Percent,
//   UsersRound,
//   Network,
//   ShieldAlert,
//   ShieldCheck,
//   Gift,
//   Coins,
//   Receipt,
//   FileText,
//   LineChart,
//   Award,
//   ArrowDownToLine,
//   NetworkIcon,
// } from "lucide-react";

// export const income = [
//   {
//     name: "Roi Income",
//     to: "/user/transaction/roi_transaction/invest",
//     icon: Percent,
//     submenu: [],
//   },
//   {
//     name: "Referral Income",
//     to: "/user/transaction/bonus_transaction",
//     icon: UsersRound,
//     submenu: [],
//   },
//   {
//     name: "Difference Referral Income",
//     to: "/user/differencereferral_transaction",
//     icon: Network,
//     submenu: [],
//   },
//   {
//     name: "Overriding Income",
//     to: "/user/transaction/overriding_transaction",
//     icon: ShieldAlert,
//     submenu: [],
//   },
//   {
//     name: "Difference Overriding Income",
//     to: "/user/differenceoverriding_transaction",
//     icon: ShieldCheck,
//     submenu: [],
//   },
//   {
//     name: "Activity Reward",
//     to: "/user/transaction/reward_transaction",
//     icon: Gift,
//     submenu: [],
//   },
//   {
//     name: "Gto Transaction",
//     to: "/user/transaction/gto_transaction",
//     icon: Coins,
//     submenu: [],
//   },
//   {
//     name: "SelfTeamTurnover Transaction",
//     to: "/user/transaction/selfteamturnover_transaction",
//     icon: LineChart,
//     submenu: [],
//   },
//   {
//     name: "Achiever Transaction",
//     to: "/user/achiever_transaction",
//     icon: Award,
//     submenu: [],
//   },
//   {
//     name: "Income Detail",
//     to: "/user/income",
//     icon: Receipt,
//     submenu: [],
//   },
// ];

// export const userMenus = [
//   {
//     name: "Dashboard",
//     to: "/user/dashboard",
//     icon: LayoutDashboard,
//     submenu: [],
//   },
//   {
//     name: "Refer & Earn",
//     to: "/user/refferral-tree",
//     icon: TreePalm,
//     submenu: [
//       {
//         name: "Referral Tree",
//         to: "/user/refferral-tree",
//         icon: NetworkIcon,
//         submenu: [],
//       },
//       {
//         name: "Referral History",
//         to: "/user/direct-members",
//         icon: List,
//         submenu: [],
//       },
//     ],
//   },
//   {
//     name: "Returns",
//     to: "/user/income",
//     icon: HandCoins,
//     submenu: income,
//   },
//   {
//     name: "RankDashboard",
//     to: "/user/rank-dashboard",
//     icon: Trophy,
//     submenu: [],
//   },
//   {
//     name: "Withdraw",
//     to: "/user/withdrawal",
//     icon: ArrowDownToLine,
//     submenu: []
//   },
//   {
//     name: "Activity",
//     to: "/user/rewards",
//     icon: Flame,
//     submenu: [],
//   },
//   {
//     name: "Staking",
//     to: "/user/topup",
//     icon: ArrowUp,
//     submenu: [],
//   },
//   {
//     name: "Alerts",
//     to: "/user/notifications",
//     icon: Bell,
//     submenu: [],
//   },
// ];


import {
  LayoutDashboard,
  HandCoins,
  Blocks,
  List,
  Handshake,
  DollarSign,
  Wallet,
  Trophy,
  Bell,
  Users,
  ChartCandlestick,
  Flag,
  Flame,
  ListChecks,
  TreePalm,
  ArrowUp,
  Ticket,
  TrendingDown,
  Layers,
} from "lucide-react";

export const income = [
  {
    name: "Roi Income",
    to: "/user/transaction/roi_transaction/invest",
    icon: ChartCandlestick,
    submenu: [],
  },
  {
    name: "Referral Income",
    to: "/user/transaction/bonus_transaction",
    icon: Handshake,
    submenu: [],
  },
    {
    name: "Difference Referral Income",
    to: "/user/differencereferral_transaction",
    icon: Handshake,
    submenu: [],
  },
  {
    name: "Overriding Income",
    to: "/user/transaction/overriding_transaction",
    icon: Flag,
    submenu: [],
  },
   {
    name: "Difference Overriding Income",
    to: "/user/differenceoverriding_transaction",
    icon: Flag,
    submenu: [],
  },
  {
    name: "Activity Reward",
    to: "/user/transaction/reward_transaction",
    icon: Flame,
    submenu: [],
  },
  {
    name: "Gto Transaction",
    to: "/user/transaction/gto_transaction",
    icon: Flag,
    submenu: [],
  },
  {
    name: "SelfTeamTurnover Transaction",
    to: "/user/transaction/selfteamturnover_transaction",
    icon: ChartCandlestick,
    submenu: [],
  },
    {
    name: "Achiever Transaction",
    to: "/user/achiever_transaction",
    icon: ChartCandlestick,
    submenu: [],
  },
    {
    name: "Income Detail",
    to: "/user/income",
    icon: Flag,
    submenu: [],
  },
];

export const userMenus = [
  {
    name: "Dashboard",
    to: "/user/dashboard",
    icon: LayoutDashboard,
    submenu: [],
  },
  // {
  //   name: "Deposit",
  //   to: "/user/deposit",
  //   icon: DollarSign,
  //   submenu: [
  //     {
  //       name: "Transactions History",
  //       to: "/user/deposit-history",
  //       icon: Blocks,
  //       submenu: [],
  //     },
  //     {
  //       name: "Crypto Deposit",
  //       to: "/user/web3-deposit",
  //       icon: List,
  //       submenu: [],
  //     },
  //     //                   {
  //     //   name: "Pay With Scanner",
  //     //   to: "/user/scanner",
  //     //   icon: List,
  //     //   submenu: [],
  //     // },
  //   ],
  // },
  {
    name: "Refer & Earn",
    to: "/user/refferral-tree",
    icon: TreePalm,
    submenu: [
      {
        name: "Referral Tree",
        to: "/user/refferral-tree",
        icon: Blocks,
        submenu: [],
      },
      {
        name: "Team Members",
        to: "/user/refferalteam-members",
        icon: List,
        submenu: [],
      },
      {
        name: "Referral History",
        to: "/user/direct-members",
        icon: List,
        submenu: [],
      },
    ],
  },
  {
    name: "Returns",
    to: "/user/income",
    icon: HandCoins,
    submenu: income,
  },
    {
    name: "RankDashboard",
    to: "/user/rank-dashboard",
    icon: HandCoins,
    submenu: [],
  },
  // {
  //   name: "Withdrawal Menu",
  //   icon: DollarSign,
  //   to: "/user/withdrawal",
  //   submenu: [
  //     {
  //       name: "Withdraw Funds",
  //       to: "/user/withdrawal",
  //       icon: Layers,
  //       submenu: [],
  //     },
  //     {
  //       name: "Compound Withdrawal",
  //       to: "/user/compound-withdrawal",
  //       icon: Layers,
  //       submenu: [],
  //     },

  //   ],
  // }, 
// {
//     name: "Tokens",
//     to: "/user/tokens",
//     icon: LayoutDashboard,
//     submenu: [
//       { name: 'Tokens', to: '/user/tokens', icon: Wallet, submenu: [], },
//       // { name: 'Wallets', to: '/user/wallets', icon: Wallet },
//       // { name: 'Stakes', to: '/user/stakes', icon: Wallet },
//       // { name: 'Transfer', to: '/user/transfer', icon: Wallet },
//       { name: 'Transaction', to: '/user/token-transactions', icon: Wallet, submenu: [], },
//       //  { name: 'Referral-Transaction', to: '/user/transaction/referral-bouns', icon: Wallet },
//         // { name: 'Staking-Transaction', to: '/user/transaction/daily-returns', icon: Wallet }
//     ],
//   },

  {
  
    name: "Withdrawals",
    to: "/user/withdrawal",
    icon: Layers,
    submenu: []
      
  },

  {
    name: "Activity",
    to: "/user/rewards",
    icon: Trophy,
    submenu: [],
  },

  // {
  //   name: "Trading Chart",
  //   to: "/user/trading",
  //   icon: TrendingDown,
  //   submenu: [],
  // },
  {
    name: "Staking",
    to: "/user/topup",
    icon: ArrowUp,
    submenu: [],
  },

  {
    name: "Alerts",
    to: "/user/notifications",
    icon: Bell,
    submenu: [],
  },
  // {
  //   name: "Subscription",
  //   to: "/user/subscription",
  //   icon: Users,
  //   submenu: [],
  // },

  // {
  //   name: "Support",
  //   to: "/user/queries",
  //   icon: Ticket,
  //   submenu: [],
  // },
];
