/// <reference types="vite/client" />

interface RequestArguments {
    method: string;
    params?: unknown[]; // more specific than `any[]`
  }
  
  interface EthereumProvider {
    isMetaMask?: boolean;
    isTrust?: boolean;
  
    request<T = unknown>(args: RequestArguments): Promise<T>;
  
    on?(eventName: string, callback: (...args: unknown[]) => void): void;
    removeListener?(eventName: string, callback: (...args: unknown[]) => void): void;
  }
  
  interface Window {
    ethereum?: EthereumProvider;
    trustwallet?: EthereumProvider;
  }
  