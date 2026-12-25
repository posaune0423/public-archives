import { hexToRgba } from '../../utils'
import type { ParsedEntity, QueryType, SDK, StandardizedQueryResult } from '@dojoengine/sdk'
import type { SchemaType } from './typescript/models.gen'
import type { GameState, Pixel } from '../../types'

export const getPixelComponentValue = (entity: ParsedEntity<SchemaType>): Pixel => {
  return {
    x: entity.models.pixelaw.Pixel?.x as number,
    y: entity.models.pixelaw.Pixel?.y as number,
    color: hexToRgba(entity.models.pixelaw.Pixel?.color as number),
  }
}

export const getPixelComponentFromEntities = (entities: StandardizedQueryResult<SchemaType>): Pixel[] => {
  return (
    entities.map((entity) => {
      return {
        x: (entity.models.pixelaw.Pixel?.x as number) ?? 0,
        y: (entity.models.pixelaw.Pixel?.y as number) ?? 0,
        color: hexToRgba(entity.models.pixelaw.Pixel?.color as number),
      }
    }) ?? []
  )
}

export const getPixelEntities = async (
  sdk: SDK<SchemaType>,
  state: GameState<SchemaType>,
  {
    upperLeftX,
    upperLeftY,
    lowerRightX,
    lowerRightY,
  }: { upperLeftX: number; upperLeftY: number; lowerRightX: number; lowerRightY: number }
) => {
  const MAX_QUERY_SIZE = 10000

  const query: QueryType<SchemaType> = {
    pixelaw: {
      Pixel: {
        $: {
          where: {
            And: [
              {
                x: {
                  $gte: upperLeftX,
                },
              },
              {
                x: {
                  $lte: lowerRightX,
                },
              },
              {
                y: {
                  $gte: upperLeftY,
                },
              },
              {
                y: {
                  $lte: lowerRightY,
                },
              },
            ],
          },
        },
      },
    },
  }

  const entities = await sdk.getEntities({
    query,
    callback: (resp) => {
      if (resp.error) {
        console.error('resp.error.message:', resp.error.message)
        return
      }
      if (resp.data) {
        state.setEntities(resp.data)
      }
    },
    limit: MAX_QUERY_SIZE,
  })

  return entities
}
