import { Injectable } from '@nestjs/common'
import { IBitgetTicker } from '../interfaces'
import { CacheRepository } from './cache.repository'

@Injectable()
export class BitgetRepository extends CacheRepository {
  source = 'Bitget'
  baseUrl = 'https://api.bitget.com/api/v2/spot'

  getTickerCode(symbol: string): string {
    const tickers = {
      BTCUSD: 'BTCUSDT',
    }

    return tickers[symbol.toUpperCase()] || symbol.toUpperCase()
  }

  getTickerURL(ticker: string): string {
    return `${this.baseUrl}/market/tickers?symbol=${ticker}`
  }

  repositoryToPrice(data: IBitgetTicker) {
    const { lastPr, change24h } = data.data[0]

    return {
      price: lastPr,
      change24h: (+change24h * 100).toFixed(2),
    }
  }
}
