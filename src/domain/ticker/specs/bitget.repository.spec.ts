import { BitgetRepository } from './../repositories'

describe('BitgetRepository', () => {
  let repository: BitgetRepository

  beforeEach(() => {
    repository = new BitgetRepository({} as any, {} as any)
  })

  it('uses the active Bitget spot v2 ticker endpoint without deprecated SPBL symbols', () => {
    expect(repository.getTickerURL('BTCUSDT')).toBe(
      'https://api.bitget.com/api/v2/spot/market/tickers?symbol=BTCUSDT',
    )
  })

  it('maps Bitget spot v2 ticker responses to price and 24h change percentage', () => {
    const result = repository.repositoryToPrice({
      code: '00000',
      msg: 'success',
      requestTime: 1783283244677,
      data: [
        {
          symbol: 'BTCUSDT',
          lastPr: '62726.44',
          change24h: '-0.00711',
        },
      ],
    } as any)

    expect(result).toEqual({
      price: '62726.44',
      change24h: '-0.71',
    })
  })
})
