export type RootStackParamList = {
    Splash: undefined;
    Auth: undefined;
    Main: undefined;
    QRPayment: undefined;
    StudentTransfer: { recipient?: string; amount?: number } | undefined;
    PersonalQR: undefined;
    PaymentSuccess: { message: string; subMessage?: string };
    SellerDashboard: undefined;
    ChatDetail: { chatId: string; name: string };
};

export type MainTabParamList = {
    Dashboard: undefined;
    Wallet: undefined;
    Chat: undefined;
};
