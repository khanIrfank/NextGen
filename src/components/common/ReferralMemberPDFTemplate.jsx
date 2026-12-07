import React from 'react';

const ReferralMemberPDFTemplate = ({ member }) => {
  return (
    <div id="referral-pdf-content" className="p-8 bg-white text-slate-900 w-[600px] mx-auto rounded-xl">
      <div className="border-b pb-4 mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Referral Member Certificate</h2>
          <p className="text-xs text-slate-500">Official Partner Program Document</p>
        </div>
        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
          Verified Member
        </span>
      </div>

      <div className="space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Member Name</p>
            <p className="font-bold text-base mt-0.5">{member?.name || 'Jane Doe'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase">Member ID</p>
            <p className="font-bold text-base mt-0.5">{member?.id || 'REF-84920'}</p>
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">Email Address:</span>
            <span className="font-medium">{member?.email || 'jane.doe@example.com'}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">Total Referrals Generated:</span>
            <span className="font-medium">{member?.totalReferrals || 14}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-100">
            <span className="text-slate-500">Joined Date:</span>
            <span className="font-medium">{member?.joinedDate || 'January 15, 2026'}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t text-center text-xs text-slate-400">
        Generated securely via your dashboard management panel.
      </div>
    </div>
  );
};

export default ReferralMemberPDFTemplate;