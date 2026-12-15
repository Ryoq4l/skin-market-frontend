import apiClient from './axios';

export interface WalletResponse {
  id: string;
  userId: string;
  availableBalance: number;
  heldBalance: number;
  totalBalance: number;
  status: string;
}

export interface WithdrawRequest {
  amount: number;
  dealId?: string;
  description?: string;
}

export interface DepositRequest {
  amount: number;
  description?: string;
}

export const getWallet = async (): Promise<WalletResponse> => {
  const response = await apiClient.get<WalletResponse>('/wallets/user');
  return response.data;
};

export const withdraw = async (request: WithdrawRequest): Promise<WalletResponse> => {
  const payload = {
    ...request,
    dealId: request.dealId ?? crypto.randomUUID(),
  };
  const response = await apiClient.post<WalletResponse>('/wallets/user/withdraw', payload);
  return response.data;
};

export const deposit = async (request: DepositRequest): Promise<WalletResponse> => {
  const response = await apiClient.post<WalletResponse>('/wallets/user/deposit', request);
  return response.data;
};
