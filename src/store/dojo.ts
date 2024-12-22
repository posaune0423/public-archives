import { createDojoStore } from '@dojoengine/sdk'
import type { SchemaType } from '../lib/dojo/typescript/models.gen'

/**
 * Global store for managing Dojo game state.
 */
export const useDojoStore = createDojoStore<SchemaType>()
