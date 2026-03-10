export const mockUser = {
    id: 'u1',
    name: 'Alex Johnson',
    email: 'alex.j@university.edu',
    balance: 5200,
    avatar: 'https://i.pravatar.cc/150?u=u1',
};

export const mockTransactions = [
    { id: 't1', title: 'Top-up', amount: 5000, type: 'credit', date: 'Today, 10:00 AM' },
    { id: 't2', title: 'Campus Canteen - Lunch', amount: -350, type: 'debit', date: 'Today, 1:30 PM' },
    { id: 't3', title: 'University Bookstore', amount: -1200, type: 'debit', date: 'Yesterday, 3:00 PM' },
    { id: 't4', title: 'Transfer to Kasun', amount: -200, type: 'debit', date: 'Yesterday, 5:45 PM' },
];

export const mockChats = [
    { id: 'c1', name: 'Kasun', lastMessage: 'Thanks for the Zyns!', time: '5:50 PM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=u2' },
    { id: 'c2', name: 'Study Group', lastMessage: 'Meeting at library?', time: '2:30 PM', unread: 2, avatar: 'https://i.pravatar.cc/150?u=u3' },
];

export const mockSeller = {
    name: 'Campus Canteen',
    dailySales: 15400,
    totalReceived: 450000,
};
