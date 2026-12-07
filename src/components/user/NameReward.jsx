import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserRewards, fetchUserBusiness } from "../../redux/rewardSlice";
import { Award, ShieldCheck } from "lucide-react";

export const NameReward = ({ rewards }) => {
  const lastCompletedReward = rewards
    ?.filter((reward) => reward.is_completed === 1)
    ?.pop();

  if (!lastCompletedReward) {
    return (
      <span className="text-muted text-xs font-semibold uppercase tracking-wider">
        No completed rank rewards yet.
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy border border-border-subtle shadow-sm">
      <Award className="w-4 h-4 text-accent animate-pulse" />
      <span className="text-xs font-bold text-ink uppercase tracking-wider">
        Achieved Rank: <span className="text-gradient font-black">{lastCompletedReward.title}</span>
      </span>
    </div>
  );
};

export default function Rewards() {
  const dispatch = useDispatch();
  const { auth } = useSelector((state) => state.auth);
  const { rewards, loading } = useSelector((state) => state.rewards);

  useEffect(() => {
    if (auth) {
      dispatch(fetchUserRewards(auth?.id));
      dispatch(fetchUserBusiness(auth?.id));
    }
  }, [dispatch, auth]);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-4">
        <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary border-t-transparent"></div>
      </div>
    );
  }

  if (!rewards || rewards.length === 0) {
    return (
      <div className="p-3 text-center text-muted text-xs font-medium">
        No rewards data available.
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center">
      <NameReward rewards={rewards} />
    </div>
  );
}

