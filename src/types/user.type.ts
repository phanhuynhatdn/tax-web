
export type Role = 'STORE_OWNER' | 'STAFF'| 'MANAGER'|'CHEF' ;

export interface UserStore {
  storeId: string;
  store: null;
  userId: string;
  role: Role;
}


export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  isActive: boolean;
  tokenVersion: number;
  isSystemAdmin: string;
  address: string;
  currentUserStore: UserStore;
  avatar: string;
  store: null;
  userStores: UserStore[];
}
