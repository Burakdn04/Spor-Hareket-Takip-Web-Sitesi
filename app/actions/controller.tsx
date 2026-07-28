import { createController } from 'remix/router'

import { assetServer } from '../assets.ts'
import { routes } from '../routes.ts'
import { HomePage } from '../ui/home-page.tsx'
import { ExercisePage } from '../ui/exercise-page.tsx'
import { CalendarPage } from '../ui/calendar-page.tsx'

export default createController(routes, {
  actions: {
    async assets(context) {
      return (
        (await assetServer.fetch(context.request)) ?? new Response('Not Found', { status: 404 })
      )
    },
    home(context) {
      return context.render(<HomePage />)
    },
    exercise(context) {
      return context.render(<ExercisePage />)
    },
    calendar(context) {
      return context.render(<CalendarPage />)
    },
  },
})
