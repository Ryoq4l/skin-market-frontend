// Wallet API service
const WALLET_BASE_URL = '/api/v1/wallets/user';

export interface WalletResponse {
  id: string;
  userId: string;
  balance: number;
  currency: string;
}

export interface WithdrawRequest {
  amount: number;
  description?: string;
}

export interface DepositRequest {
  amount: number;
  description?: string;
}

// Получить баланс пользователя
export const getWallet = async (): Promise<WalletResponse> => {
  const response = await fetch(WALLET_BASE_URL, {
    method: 'GET',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('Unauthorized');
    }
    if (response.status === 404) {
      throw new Error('Wallet not found');
    }
    throw new Error(`Failed to get wallet: ${response.status}`);
  }

  return response.json();
};

// Списать средства (покупка)
export const withdraw = async (request: WithdrawRequest): Promise<WalletResponse> => {
  const response = await fetch(`${WALLET_BASE_URL}/withdraw`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    if (response.status === 400) {
      const error = await response.json().catch(() => ({ message: 'Invalid request' }));
      throw new Error(error.message || 'Insufficient funds');
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error('Unauthorized');
    }
    throw new Error(`Failed to withdraw: ${response.status}`);
  }

  return response.json();
};

// Пополнить баланс
export const deposit = async (request: DepositRequest): Promise<WalletResponse> => {
  const response = await fetch(`${WALLET_BASE_URL}/deposit`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to deposit: ${response.status}`);
  }

  return response.json();
};