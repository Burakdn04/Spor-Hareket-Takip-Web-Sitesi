import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: get('/'),
  exercise: get('/exercise'),
  calendar: get('/calendar'),
})
