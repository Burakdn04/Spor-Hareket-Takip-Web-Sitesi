import { router } from '../../app/router.ts'

export default async (request: Request) => {
  try {
    return await router.fetch(request)
  } catch (error) {
    console.error(error)
    return new Response('Internal Server Error', { status: 500 })
  }
}

export const config = {
  path: '/*',
}