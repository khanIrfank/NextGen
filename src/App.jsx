import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./web/components/common/ThemeContext";
import UserDetails from "./pages/admin/UserDetails";
import NotificationForm from "./pages/admin/NotificationForm";
import NotificationsTable from "./pages/admin/NotificationTable";
import Home from "./web/pages/Home";
import PubLayout from "./web/Layouts/PubLayout";
import TransactionDashboard from "./pages/admin/Achievers";
import InvestmentDashboard from "./pages/admin/Investments";
import ActivityLogs from "./pages/admin/ActivityLogs";
import InvestmentViewer from "./pages/user/UserInvestments";
import Nowpayments from "./pages/user/Nowpayment";
import UserIncome from "./pages/user/UserIncome";
import ForgotPassword from "./pages/auth/ForgotPassword";
import TokenTransactions from "./pages/user/TokenTransactions";
import Tokens from "./pages/user/Tokens";
import TokenManager from "./pages/admin/TokenManager";
import TokenDashboard from "./pages/admin/TokenDashboard";
import AdminPrWithReq from "./pages/admin/AdminPrWithReq";
import AdminUplineTransactions from "./pages/admin/AdminUplineTransactions";
import UplineTransactions from "./pages/user/UplineTransactions";
import ReferralTransaction from "./pages/user/Referraltransaction";
import OverridingTransaction from "./pages/user/Overridingtransaction";
import GtoTransaction from "./pages/user/Gtotransaction";
import SelfTeamTurnoverTransaction from "./pages/user/Selfteamturnovertransaction";
import AchieverTransactions from "./pages/user/Achievertransactions";
import Login from "./pages/auth/Login";
import Registration from "./pages/auth/Registration";
import AdminLogin from "./pages/auth/AdminLogin";
import AdminPrivateRoute from "./components/common/AdminPrivateRoutes";
import AdminAchieverBatches from "./pages/admin/AdminAchieverBatches";
import AdminMonthlyBonus from "./pages/admin/AdminMonthlyBonus";
import DifferenceReferralTransaction from "./pages/user/Differencereferraltransaction";
import DifferenceOverridingTransaction from "./pages/user/Differenceoverridingtransaction";

import { createAppKit, useAppKitProvider } from "@reown/appkit/react";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { arbitrum, bscTestnet, mainnet , bsc } from "@reown/appkit/networks";
import PrivacyPolicy from "./web/pages/HomeSections/Privacy";



// 1. Get projectId
const projectId = "f60e63537e117b72a99b5481ba3ba47a";

// 2. Set the networks
// const networks = [bscTestnet];
const networks = [bsc];

// 3. Create a metadata object - optional
const metadata = {
  name: "NextGen",
  description: "NextGen is a decentralized platform for trading and investment.",
  url: "https://mwtoken.live", // origin must match your domain & subdomain
  icons: ["https://mwtoken.live/logo.png"],
};

// 4. Create a AppKit instance
createAppKit({
  adapters: [new EthersAdapter()],
  networks,
  metadata,
  projectId,
  features: {
    analytics: true, // Optional - defaults to your Cloud configuration
  },
});

const Unauthorized = React.lazy(() => import("./pages/shared/Unauthorized"));
const NotFound = React.lazy(() => import("./pages/shared/NotFound"));

const PrivateRoute = React.lazy(
  () => import("./components/common/PrivateRoutes"),
);
const LoaderModal = React.lazy(() => import("./components/common/LoaderModal"));
const ErrorFallback = React.lazy(
  () => import("./components/common/ErrorFallback"),
);

// Admin pages
const Dashboard = React.lazy(() => import("./pages/admin/Dashboard"));
const Plans = React.lazy(() => import("./pages/admin/Plans"));
const Users = React.lazy(() => import("./pages/admin/Users"));
const AdmingtoTransaction = React.lazy(
  () => import("./pages/admin/AdmingtoTransaction"),
);
const AdminSelfTeamTurnoverTransaction = React.lazy(
  () => import("./pages/admin/AdminSelfTeamTurnoverTransaction"),
);
const AdminAchieverTransaction = React.lazy(
  () => import("./pages/admin/AdminAchieverTransaction"),
);
const TicketsTable = React.lazy(
  () => import("./pages/admin/tickets/TicketsTable"),
);
const TicketChat = React.lazy(() => import("./pages/admin/tickets/TicketChat"));
const Reports = React.lazy(() => import("./pages/admin/Reports"));
const Web3Address = React.lazy(() => import("./pages/admin/Web3Address"));
const Income = React.lazy(() => import("./pages/admin/Income"));
const Setting = React.lazy(() => import("./pages/admin/Setting"));
const WithdrawalRequests = React.lazy(
  () => import("./pages/admin/WithdrawalRequests"),
);
const RoiRequest = React.lazy(() => import("./pages/admin/RoiRequest"));

const Deposits = React.lazy(() => import("./pages/admin/Deposits"));
const RewardTransactions = React.lazy(
  () => import("./pages/admin/RewardTransactions"),
);
const TopupList = React.lazy(() => import("./pages/admin/TopupList"));
const RewardsList = React.lazy(() => import("./pages/admin/RewardsList"));
const PrincipleWithdrawal = React.lazy(
  () => import("./components/modals/PrincipleWithdrawal"),
);

// User pages
const UserDashboard = React.lazy(() => import("./pages/user/Dashboard"));
const Profile = React.lazy(() => import("./pages/user/Profile"));
const Deposit = React.lazy(() => import("./pages/user/Deposit"));
const Notifications = React.lazy(() => import("./pages/user/Notifications"));
const DepositHistory = React.lazy(() => import("./pages/user/DepositHistory"));
const UserDirectMember = React.lazy(
  () => import("./pages/user/UserDirectMember"),
);
const UserReferralTree = React.lazy(
  () => import("./pages/user/UserReferralTree"),
);
const TradeTransactions = React.lazy(
  () => import("./pages/user/TradeTransactions"),
);
const MyTransactions = React.lazy(() => import("./pages/user/MyTransactions"));
const InvestmentPlans = React.lazy(
  () => import("./pages/user/InvestmentPlans"),
);
const Rewards = React.lazy(() => import("./pages/user/Rewards"));
const UserTopup = React.lazy(() => import("./pages/user/UserTopup"));
const Withdrawals = React.lazy(() => import("./pages/user/Withdrawals"));
const RankDashboard = React.lazy(() => import("./pages/user/RankDashboard"));
const RewardTransaction = React.lazy(
  () => import("./pages/user/RewardTransaction"),
);

const TeamTableView = React.lazy(() => import("./pages/user/TeamTableView"));

const Tradings = React.lazy(() => import("./pages/user/Tradings"));
const QueryList = React.lazy(() => import("./pages/user/query/QueryList"));
const QueryChat = React.lazy(() => import("./pages/user/query/QueryChat"));
const AddQuery = React.lazy(() => import("./pages/user/query/AddQuery"));

// Loading fallback component
const LoadingFallback = () => <LoaderModal isLoading={true} />;

function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onError={(error, errorInfo) => {
          // Log error to your error reporting service
          console.error("Application Error:", error, errorInfo);
        }}
      >
        <Toaster position="top-right" reverseOrder={false} />
        <Router>
          <div className="App">
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                {/* Public routes */}
                <Route element={<PubLayout />}>
                  <Route path="/" element={<Home />} />
                </Route>
                <Route path="*" element={<NotFound />} />
                <Route path="/unauthorized" element={<Unauthorized />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/registration" element={<Registration />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route
                  path="/reset-password/:token"
                  element={<ForgotPassword />}
                />

                {/* ***********************admin routes *************************** */}
                <Route element={<AdminPrivateRoute />}>
                  <Route path="/admin/dashboard" element={<Dashboard />} />
                  <Route path="/admin/plans" element={<Plans />} />
                  <Route path="/admin/users" element={<Users />} />
                  <Route path="/admin/tickets" element={<TicketsTable />} />
                  <Route path="/admin/reports" element={<Reports />} />
                  <Route path="/admin/income" element={<Income />} />
                  <Route path="/admin/web3" element={<Web3Address />} />
                  <Route path="/admin/settings" element={<Setting />} />
                  <Route
                    path="/admin/activity"
                    element={<ActivityLogs />}
                  ></Route>
                  <Route
                    path="/admin/withdrawals"
                    element={<WithdrawalRequests />}
                  />
                  <Route path="/admin/token" element={<TokenManager />} />
                  <Route
                    path="/admin/token-dashboard"
                    element={<TokenDashboard />}
                  />
                  <Route path="/admin/roi-request" element={<RoiRequest />} />
                  <Route
                    path="/admin/working-request"
                    element={<RoiRequest />}
                  />
                  <Route
                    path="/admin/rewards-request"
                    element={<RoiRequest />}
                  />

                  <Route path="/admin/deposits" element={<Deposits />} />
                  <Route
                    path="/admin/upline-income"
                    element={<AdminUplineTransactions />}
                  />
                  <Route path="/admin/topup" element={<TopupList />} />
                  <Route
                    path="/admin/ticket/:ticketId"
                    element={<TicketChat />}
                  />
                  <Route path="/admin/reward-plans" element={<RewardsList />} />
                  <Route
                    path="/admin/reward-transactions"
                    element={<RewardTransactions />}
                  />
                  <Route
                    path="/admin/check/profile/:id"
                    element={<UserDetails />}
                  />
                  <Route
                    path="/admin/token-dashboard"
                    element={<TokenDashboard />}
                  />

                  <Route
                    path="/admin/notifications"
                    element={<NotificationForm />}
                  />
                  <Route
                    path="/admin/notification/list"
                    element={<NotificationsTable />}
                  />
                  <Route
                    path="/admin/achivers"
                    element={<TransactionDashboard />}
                  />
                  <Route
                    path="/admin/investments"
                    element={<InvestmentDashboard />}
                  />
                  <Route
                    path="/admin/gtotransactions"
                    element={<AdmingtoTransaction />}
                  />
                  <Route
                    path="/admin/selfteamtransactions"
                    element={<AdminSelfTeamTurnoverTransaction />}
                  />
                  <Route
                    path="/admin/achieverbonus-transactions"
                    element={<AdminAchieverTransaction />}
                  />

                  <Route
                    path="/admin/pending-principle-withdrawal-request"
                    // element={<AdminPrWithReq />}
                    element={<RoiRequest />}
                  />
                  <Route
                    path="/admin-achiever-batches-request"
                    element={<AdminAchieverBatches />}
                  />
                  <Route
                    path="/admin-monthly-bonus"
                    element={<AdminMonthlyBonus />}
                  />
                </Route>

                {/* ******************** User Routes ********************* */}
                <Route element={<PrivateRoute />}>
                  <Route
                    path="/user/principle-withdrawal"
                    element={<PrincipleWithdrawal />}
                  />
                  <Route path="/user/profile/:id" element={<Profile />} />
                  <Route path="/user/dashboard" element={<UserDashboard />} />
                  <Route path="/user/web3-deposit" element={<Deposit />} />
                  <Route
                    path="/user/notifications"
                    element={<Notifications />}
                  />
                  <Route
                    path="/user/deposit-history"
                    element={<DepositHistory />}
                  />
                  <Route path="/user/scanner" element={<Nowpayments />} />
                  <Route
                    path="/user/direct-members"
                    element={<UserDirectMember />}
                  />
                  <Route path="/user/income" element={<UserIncome />} />
                  <Route
                    path="/user/refferral-tree"
                    element={<UserReferralTree />}
                  />
                  <Route path="/user/refferalteam-members" element={<TeamTableView />} />
                  <Route
                    path="/user/user-investments"
                    element={<InvestmentViewer view="list" />}
                  />

                  <Route
                    path="/user/subscription"
                    element={<InvestmentPlans />}
                  />
                  <Route
                    path="/user/transaction/reward_transaction"
                    element={<RewardTransaction />}
                  />

                  <Route path="/user/tokens" element={<Tokens />} />

                  <Route
                    path="/user/token-transactions"
                    element={<TokenTransactions />}
                  />

                  <Route path="/user/topup" element={<UserTopup />} />
                  <Route path="/user/withdrawal" element={<Withdrawals />} />

                  <Route path="/user/trading" element={<Tradings />} />
                  <Route
                    path="/user/transaction/roi_transaction/invest"
                    element={<TradeTransactions />}
                  />
                  <Route
                    path="/user/transaction/bonus_transaction"
                    element={<ReferralTransaction />}
                  />
                  <Route
                    path="/user/differencereferral_transaction"
                    element={<DifferenceReferralTransaction />}
                  />
                  <Route
                    path="/user/differenceoverriding_transaction"
                    element={<DifferenceOverridingTransaction />}
                  />
                  <Route
                    path="/user/transaction/overriding_transaction"
                    element={<OverridingTransaction />}
                  />
                  <Route
                    path="/user/transaction/gto_transaction"
                    element={<GtoTransaction />}
                  />
                  <Route
                    path="/user/transaction/selfteamturnover_transaction"
                    element={<SelfTeamTurnoverTransaction />}
                  />
                  <Route
                    path="/user/achiever_transaction"
                    element={<AchieverTransactions />}
                  />
                  <Route
                    path="/transactions/:source"
                    element={<MyTransactions />}
                  />
                  <Route
                    path="/user/rank-dashboard"
                    element={<RankDashboard />}
                  />

                  <Route
                    path="/transactions/compound-roi"
                    element={<MyTransactions transaction_type="compound_roi" />}
                  />
                  <Route path="/user/rewards" element={<Rewards />} />
                  <Route path="/user/queries" element={<QueryList />} />
                  <Route
                    path="/user/queries/:ticketId"
                    element={<QueryChat />}
                  />
                  <Route path="/user/query/create" element={<AddQuery />} />
                </Route>
              </Routes>
            </Suspense>
          </div>
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
