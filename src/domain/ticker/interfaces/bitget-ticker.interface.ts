export type IBitgetTicker = {
  code: string
  data: {
    askPr: string
    askSz: string
    baseVolume: string
    bidPr: string
    bidSz: string
    change24h: string
    changeUtc24h: string
    high24h: string
    lastPr: string
    low24h: string
    open: string
    openUtc: string
    quoteVolume: string
    symbol: string
    ts: string
    usdtVolume: string
  }[]
  msg: string
  requestTime: number
}
