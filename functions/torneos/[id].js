import { seoResponse } from '../../server/pages-function.mjs'

export const onRequest = (context) => seoResponse(context, 'tournament')
