import React, { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import { useSelector, useDispatch } from "react-redux";
import { makeTrade, resetState } from "../../redux/tradeSlice";
import TradeSuccessModal from "../modals/TradeSuccessModal";
import { getMyProfile } from "../../redux/userSlice";
import { selectUser } from "../../redux/authSlice";

const TradeNow = () => {
  const dispatch = useDispatch();
  const [latestDate, setLatestDate] = useState(null);
  const [canShowButton, setCanShowButton] = useState(false);
  const [countdown, setCountdown] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isWeekend, setIsWeekend] = useState(false);
  const { loading, message } = useSelector((state) => state.trade);
  const user = useSelector(selectUser);
  const { myprofile } = useSelector((state) => state.users);

  // ✅ Fetch user profile once
  useEffect(() => {
    dispatch(getMyProfile());
  }, []);

  // ✅ Fetch latest ROI date — sirf ek baar
  useEffect(() => {
    const fetchLatestRoiDate = async () => {
      try {
        const res = await axios.get(`/referral/latest`);
        if (res.data?.latestRoiDate) {
          const roiDate = new Date(res.data.latestRoiDate);
          setLatestDate(roiDate);
        } else {
          setCanShowButton(true);
        }
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setCanShowButton(true);
        } else {
          console.error("Error fetching ROI date:", err);
        }
      }
    };

    fetchLatestRoiDate();
  }, []);

  // ✅ Countdown timer
  useEffect(() => {
    if (!latestDate) return;

    const timer = setInterval(() => {
      const now = new Date();
      const nextRoiTime = new Date(latestDate.getTime() + 24 * 60 * 60 * 1000);
      const diff = nextRoiTime - now;

      if (diff <= 0) {
        setCanShowButton(true);
        setCountdown("");
        clearInterval(timer);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setCountdown(
          `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [latestDate]);

  // ✅ FIXED: reload ke baad resetState — infinite loop band
  useEffect(() => {
    if (message) {
      setShowSuccessMessage(true);
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
        dispatch(resetState()); // ✅ pehle state reset karo
        window.location.reload(); // phir reload
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // ✅ FIXED: userId hata diya
  async function handleTrade(pair) {
    if (!myprofile?.active_plan) {
      alert("Please activate a Plan first");
      return;
    }
    dispatch(makeTrade({ pair }));
  }

  return (
    <div className="w-full">
      <TradeSuccessModal
        isOpen={showSuccessMessage}
        onClose={() => setShowSuccessMessage(false)}
        message={"Mining Reward successful"}
      />

      <div className="text-center">
        {isWeekend ? (
          <div className="relative overflow-hidden bg-navy border border-border-subtle shadow-md rounded-2xl p-6 backdrop-blur-md">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div className="relative flex flex-col items-center space-y-3">
              <div className="p-3 bg-primary/10 border border-primary/20 rounded-2xl shadow-inner">
                <svg
                  className="w-7 h-7 text-primary animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <div className="text-center">
                <h3 className="text-xs uppercase tracking-widest text-muted font-bold mb-1">
                  Weekend Market Closed
                </h3>
                <div className="text-lg font-bold text-ink">
                  Next Trading Day: Monday
                </div>
              </div>
            </div>
          </div>
        ) : canShowButton ? (
          <div className="relative flex w-full justify-center items-center">
            <button
              onClick={() => handleTrade("DOGE")}
              disabled={loading}
              className="relative px-8 py-3 rounded-xl bg-primary text-white flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 active:scale-95 hover:bg-primary-light shadow-lg shadow-primary/25 disabled:opacity-50 font-bold uppercase tracking-wider text-xs"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-bold uppercase tracking-wider">Processing...</span>
                </div>
              ) : (
                <span className="text-xs font-bold uppercase tracking-wider text-white">
                  Execute Trade
                </span>
              )}
            </button>
          </div>
        ) : countdown ? (
          <div className="relative overflow-hidden bg-navy rounded-2xl p-6 border border-border-subtle shadow-md backdrop-blur-md">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div className="relative flex flex-col items-center">
              <div className="text-center">
                <h2 className="text-base font-bold text-ink">
                  Complete for Today
                </h2>
                <div className="text-muted text-xs font-medium mt-2">
                  <p className="mb-2">Next trading opportunity in</p>
                  <span className="bg-primary/10 border border-primary/20 text-accent font-mono font-bold text-base px-6 py-2 mt-1 rounded-xl inline-block shadow-sm">
                    {countdown}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative bg-navy rounded-2xl p-6 border border-border-subtle shadow-md backdrop-blur-md">
            <div className="flex flex-col items-center">
              <div className="text-sm font-semibold text-muted animate-pulse">
                Loading Trading Data...
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradeNow;