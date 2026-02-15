// types.ts
export interface Candle {
  time: number;
  open: number;
  close: number;
  high: number;
  low: number;
}

export interface BotConfig {
  email: string;
  entryValue: number;
  stopWin: number;
  stopLoss: number;
}

export interface LogEntry {
  id: string;
  timestamp: number;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning' | 'signal';
}

// Lista categorizada para o Select
export const ASSETS_BY_CATEGORY = {
    "FOREX E METAIS": [
        "EURUSD", "EURGBP", "GBPJPY", "EURJPY", "GBPUSD", "USDJPY", "AUDCAD", "NZDUSD",
        "USDCHF", "XAUUSD", "XAGUSD", "AUDUSD", "USDCAD", "AUDJPY", "GBPCAD", "GBPCHF",
        "GBPAUD", "EURCAD", "CHFJPY", "CADCHF", "EURAUD", "USDNOK", "EURNZD", "USDSEK",
        "USDTRY", "USDINR", "USDPLN", "USDBRL", "USDZAR", "USDSGD", "USDHKD", "AUDCHF",
        "AUDNZD", "CADJPY", "EURCHF", "GBPNZD", "NZDCAD", "NZDJPY", "EURSEK", "EURNOK",
        "CHFSGD", "EURSGD", "USDMXN", "USDTHB", "USDRUB", "AUDDKK", "AUDMXN", "AUDNOK",
        "AUDSEK", "AUDSGD", "AUDTRY", "CADMXN", "CADNOK", "CADPLN", "CADTRY", "CHFDKK",
        "CHFNOK", "CHFSEK", "CHFTRY", "DKKPLN", "DKKSGD", "EURDKK", "EURMXN", "EURTRY",
        "EURZAR", "GBPILS", "GBPMXN", "GBPNOK", "GBPPLN", "GBPSEK", "GBPSGD", "GBPTRY",
        "NOKDKK", "NOKJPY", "NOKSEK", "NZDDKK", "NZDMXN", "NZDNOK", "NZDSEK", "NZDSGD",
        "NZDTRY", "NZDZAR", "PLNSEK", "SEKDKK", "SEKJPY", "SGDJPY", "USDDKK", "NZDCHF",
        "GBPHUF", "USDCZK", "USDHUF", "CADSGD", "EURCZK", "EURHUF"
    ],
    "MERCADO OTC": [
        "EURUSD-OTC", "EURGBP-OTC", "USDCHF-OTC", "EURJPY-OTC", "NZDUSD-OTC", 
        "GBPUSD-OTC", "GBPJPY-OTC", "USDJPY-OTC", "AUDCAD-OTC", "USDXOF-OTC", 
        "USDZAR-OTC", "USDSGD-OTC", "USDINR-OTC", "USDHKD-OTC"
    ],
    "CRIPTOMOEDAS": [
        "BTCUSD", "XRPUSD", "ETHUSD", "LTCUSD", "DSHUSD", "BCHUSD", "OMGUSD", "ZECUSD", 
        "ETCUSD", "BTGUSD", "QTMUSD", "XLMUSD", "TRXUSD", "EOSUSD", "BTCUSD-L", "ETHUSD-L", 
        "LTCUSD-L", "BCHUSD-L", "IOTUSD-L", "XLMUSD-L", "NEOUSD-L", "ADAUSD-L", "XEMUSD-L", 
        "XRPUSD-L", "TRXUSD-L", "EOSUSD-L", "BNBUSD-L", "BSVUSD-L", "ONTUSD-L", "ATOMUSD-L"
    ],
    "AÇÕES (STOCKS)": [
        "AMAZON", "APPLE", "BAIDU", "CISCO", "FACEBOOK", "GOOGLE", "INTEL", "MSFT", 
        "YAHOO", "AIG", "CITI", "COKE", "GE", "GM", "GS", "JPM", "MCDON", "MORSTAN", 
        "NIKE", "ALIBABA", "YANDEX", "TWITTER", "FERRARI", "TESLA", "SNAP", "AMD", 
        "ALGN", "ANSS", "DRE", "IDXX", "RMD", "SU", "TFX", "TMUS", "DBX", "SPOT", 
        "JUVEM", "ASRM", "MANU", "ACB", "CGC", "CRON", "GWPH", "MJ", "TLRY", "BUD", 
        "LYFT", "PINS", "ZM", "UBER", "MELI", "BYND", "WORK", "CAN", "VIAC", "TFC"
    ],
    "AÇÕES NYSE/NASDAQ": [
        "MMM:US", "ABT:US", "ABBV:US", "ACN:US", "ATVI:US", "ADBE:US", "AAP:US", "AA:US", 
        "AGN:US", "MO:US", "AMGN:US", "T:US", "ADSK:US", "BAC:US", "BBY:US", "BA:US", 
        "BMY:US", "CAT:US", "CTL:US", "CVX:US", "CTAS:US", "CTXS:US", "CL:US", "CMCSA:US", 
        "CXO:US", "COP:US", "ED:US", "COST:US", "CVS:US", "DHI:US", "DHR:US", "DRI:US", 
        "DVA:US", "DAL:US", "DVN:US", "DO:US", "DLR:US", "DFS:US", "DISCA:US", "DOV:US", 
        "DTE:US", "DNB:US", "ETFC:US", "EMN:US", "EBAY:US", "ECL:US", "EIX:US", "EMR:US", 
        "ETR:US", "EQT:US", "EFX:US", "EQR:US", "ESS:US", "EXPD:US", "EXR:US", "XOM:US", 
        "FFIV:US", "FAST:US", "FRT:US", "FDX:US", "FIS:US", "FITB:US", "FSLR:US", "FE:US", 
        "FISV:US", "FLS:US", "FMC:US", "FBHS:US", "FCX:US", "FTR:US", "GILD:US", "HAS:US", 
        "HON:US", "IBM:US", "KHC:US", "LMT:US", "MA:US", "MDT:US", "MU:US", "NFLX:US", 
        "NEE:US", "NVDA:US", "PYPL:US", "PFE:US", "PM:US", "PG:US", "QCOM:US", "DGX:US", 
        "RTN:US", "CRM:US", "SLB:US", "SBUX:US", "SYK:US", "DIS:US", "TWX:US", "VZ:US", 
        "V:US", "WMT:US", "WBA:US", "WFC:US"
    ],
    "ÍNDICES E ETFS": [
        "DUBAI", "TA25", "QQQ", "SPY", "EEM", "FXI", "IWM", "GDX", "XOP", "XLK", "XLE", 
        "XLU", "IEMG", "XLY", "IYR", "SQQQ", "OIH", "SMH", "EWJ", "XLB", "DIA", "TLT", 
        "SDS", "EWW", "XME", "QID", "AUS200", "FRANCE40", "GERMANY30", "HONGKONG50", 
        "SPAIN35", "US30", "USNDAQ100", "JAPAN225", "USSPX500", "UK100"
    ],
    "COMMODITIES": ["UKOUSD", "XPTUSD", "USOUSD", "FDJP"]
};