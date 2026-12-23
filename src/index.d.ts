import { ApisauceInstance } from "apisauce";

export = Wealthica

declare var Wealthica: {
  init(config: APIConfig): APIInterface;
};

interface APIInterface {
  constructor(config: APIConfig)
  __init(): APIInterface
  login(loginName?: string): APIUserInterface
  getToken(options: TokenOptions): Promise<string>
  fetchToken(): Promise<string>
  authApi: ApisauceInstance
  api: ApisauceInstance
  getTeam(): string;
  getConnectData(options: ConnectDataOptions): Promise<ConnectData>
  connect(options?: ConnectDataOptions): APIInterface
  reconnect(institutionId: string, options?: ConnectDataOptions): APIInterface
  verifyMfa(institutionId: string, options?: ConnectDataOptions): APIInterface
  onConnection(callback: Function): APIInterface
  onError(callback: Function): APIInterface
  onEvent(callback: Function): APIInterface
  providers: ProvidersInterface
  teams: TeamsInterface
}

interface ProvidersInterface {
  constructor(api: APIInterface)
  getList(options?: ProvidersOptions): Promise<Provider[]>
  getOne(id: string): Promise<Provider>
}

interface TeamsInterface {
  constructor(api: APIInterface)
  info(): Promise<{}>
}

interface APIUserInterface extends APIInterface {
  userApi: ApisauceInstance
  institutions: InstitutionsInterface
  history: HistoryInterface
  transactions: TransactionsInterface
  positions: PositionsInterface
}

interface InstitutionsInterface {
  constructor(api: APIUserInterface)
  getList(): Promise<Institution[]> | Promise<never>
  getOne(id: string, params?: {}): Promise<Institution> | Promise<never>
  sync(id): Promise<Institution> | Promise<never>
  remove(id): Promise<void> | Promise<never>
}

interface HistoryInterface {
  constructor(api: APIUserInterface)
  getList(options: HistoryListOptions): Promise<BalanceHistory[]> | Promise<never>
}

interface TransactionsInterface {
  constructor(api: APIUserInterface)
  getList(options: TransactionsOptions): Promise<Transactions[]> | Promise<never>
  getOne(options: TransactionOptions): Promise<Transactions> | Promise<never>
}

interface PositionsInterface {
  constructor(api: APIUserInterface)
  getList(options: PositionsOptions): Promise<Position[]> | Promise<never>
}

type APIConfig = {
  clientId: string;
  secret?: string;
  baseURL?: string;
  connectURL?: string;
  redirectURI?: string;
  loginName?: string | null;
  authEndpoint?: string;
  auth?: {
    headers?: object;
    params?: object;
  },
  authorizer?(callback: Function): void | Promise<void>;
}

type TokenOptions = {
  minimumLifetime: number;
}

type ConnectDataOptions = {
  provider?: string;
  institutionId?: string;
  connectionRoute?: string;
  state?: string;
  origin: string | undefined;
  lang: string;
  redirectURI: string;
  providers: Array<string> | undefined;
  disabledProviders: Array<string> | undefined;
  providerGroups: Array<string> | undefined;
  theme: string;
  providersPerLine: number | string;
  features: string;
  closeButton?: boolean;
  webhookURI: string;
}

type ConnectData = {
  url: string;
  token: string;
}

type TransactionsOptions = {
  institutions?: Array<string>;
  investments?: Array<string>;
  groups?: Array<string>;
  from?: string;
  to?: string;
  assets?: boolean;
  liabilities?: boolean;
  banking?: boolean;
  types?: Array<string>;
  deleted?: Boolean;
  invalid?: Boolean;
  new?: Boolean;
  peek?: Boolean;
  missing?: Boolean;
  last?: string;
  limit?: number;
  sort?: string;
  security?: Boolean;
  skip_date_filter?: Boolean;
  institutionId?: string;
}

type TransactionOptions = {
  txId: string;
}

type PositionsOptions = {
  groups?: Array<string>;
  institutions?: Array<string>;
  investments?: Array<string>;
  assets?: Boolean;
  liabilities?: Boolean;
  banking?: Boolean;
}

type Part = {
  direction: string;
  ticker: string;
  provider_ticker: string;
  amount: number;
  asset_is_verified?: boolean | null;
  fiat_asset_is_verified?: boolean | null;
  other_parties: any[];
}

type Transactions = {
  _id: string;
  id: string;
  user: string;
  institution?: string;
  investment?: string;
  asset?: string;
  type: string;
  origin_type: string;
  origin_id?: string;
  date: string;
  processing_date?: string;
  settlement_date?: string;
  timestamp?: string;
  description: string;
  note?: string;
  category?: string;
  origin_category?: string;
  /** In the account's currency */
  currency_amount?: number | null;
  amounts?: Array<{ currency: string; amount: number }>;
  /** Only returned by getOne() */
  currency?: string;
  /** In the user's preferred currency, only returned by getOne() */
  amount?: number | null;
  fee?: number | null;
  quantity?: number | null;
  symbol?: string | null;
  security?: {
    _id: string;
    name: string;
    symbol?: string;
    type: string;
    currency: string;
  };
  other_parties?: string[];
  user_created?: boolean;
  new?: boolean;
  deleted?: boolean;
  missing?: boolean;
  incomplete?: string[];
  history?: Array<{ date: string; paths: string[]; values?: any }>;
  /** Only filled for some crypto transactions */
  parts?: Part[];
  /** Only set for some crypto transactions */
  misc?: any;
}

type HistoryListOptions = {
  institutions: string[];
  from?: string;
  to?: string;
  investments?: string[];
}

type BalanceHistory = {
  _id: string;
  user: string;
  date: string;
  /** Missing on asset and liability entries */
  institution?: string;
  /** Missing on asset and liability entries */
  investment?: string;
  asset?: string;
  liability?: string;
  /** In the currency of the account, asset or liability, null before the first transaction of an asset or liability */
  currency_value: number | null;
  /** In CAD, null in the same cases */
  value: number | null;
  book_value?: number | null;
}

type ProvidersOptions = {
  /** false leaves out unpublished providers, true returns only those */
  unpublished?: boolean;
}

type Provider = {
  /** Unique ID, e.g. questrade */
  type: string;
  /** Missing on a few unpublished providers */
  name?: string;
  url?: string;
  categories?: string[];
  /** Fields the user fills in to connect: username and password when not set */
  credentials?: string[];
  oauth?: boolean;
  scopes?: string[];
  client_id?: string;
  authorize_url?: string;
  features?: {
    accounts?: number;
    positions?: number;
    transactions?: number;
    documents?: number;
    nfts?: number;
  };
  instructions?: { en?: string; fr?: string; pt?: string };
  note?: string;
  logo_svg?: string;
  beta?: boolean;
  unpublished?: boolean;
  outage: boolean;
  outage_incident_link?: string;
}

type Investment = {
  _id: string;
  id: string;
  account_number?: string;
  name?: string;
  type: string;
  currency: string;
  /** In the account's currency */
  currency_value: number;
  /** In the user's preferred currency */
  value: number;
  /** In the account's currency, null for some crypto wallets */
  cash: number | null;
  interest_rate?: number;
  category: string;
  owner_type?: string;
  registered: boolean;
  banking: boolean;
  groups: string[];
  ignored: boolean;
  inactive: boolean;
}

type Institution = {
  _id: string;
  id: string;
  user: string;
  /** The provider's type, e.g. questrade */
  type: string;
  name?: string;
  manual: boolean;
  logo?: string;
  investments: Investment[];
  /** In the user's preferred currency */
  value: number;
  authorized?: boolean;
  sync_status: string;
  sync_status_details?: {
    investments: string;
    positions: string;
    transactions: string;
    documents: string;
    date?: string;
  };
  sync_error?: {
    name: string;
    message: string;
    options?: string[];
  };
  sync_date?: string;
  sync_request_date?: string;
  retry_count?: number;
  retry_date?: string;
  webhook_uri?: string | null;
  creation_date: string;
  deleted?: boolean;
}

type Position = {
  _id: string;
  class: string;
  classes: {
    class: string;
    weight: number;
  };
  category: string;
  categories: Array<string>;
  security: Security;
  investments: Array<PositionInvestment>
  quantity: number;
  book_value: number;
  market_value: number;
  gain_amount: number;
  gain_percent: number;
}

type Security = {
  _id: string;
  currency: string;
  symbol: string;
  type: string;
  name: string;
  aliases: Array<string>;
  last_price: number;
  last_date: string;
  high_price: number;
  high_date: string;
  low_price: number;
  low_date: string;
  cusip: string;
}

type PositionInvestment = {
  institution: string;
  investment: string;
  currency: string;
  quantity: number;
  book_value: number;
  market_value: number;
  value: number;
  gain_amount: number;
  gain_percent: number;
}
