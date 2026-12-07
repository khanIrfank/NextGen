import React from 'react';
import UserTableRow from './UserTableRow';
import { Users } from 'lucide-react';

const UserTable = ({ 
  users, 
  currentPage, 
  itemsPerPage,
  onHandleCash, 
  onHandleSession, 
  onHandleDelete 
}) => {
  const tableHeaders = [
    'S.No',
    'E-mail',
    // 'Wallet',
    'Package',
    'Account Status',
    'Package Status',
    'Direct Income',
    'ROI',
    'Created at',
    'Action'
  ];

  return (
    <div className="max-h-[680px] overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#05010d] [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
        {users?.map((user, index) => (
          <UserTableRow
            key={user.id || index}
            user={user}
            index={index}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            onHandleCash={onHandleCash}
            onHandleSession={onHandleSession}
            onHandleDelete={onHandleDelete}
            variant="card"
          />
        ))}
      </div>
    </div>
  );
};

export default UserTable;

