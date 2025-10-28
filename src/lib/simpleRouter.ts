import { defineComponent, h, inject, reactive, ref } from 'vue'
import type { App, Component, Ref } from 'vue'

type RouteRecord = {
  path: string
  component: Component | (() => Promise<Component>)
  name?: string
  meta?: Record<string, any>
}

type RouteLocation = {
  path: string
  params: Record<string, string>
  meta: Record<string, any>
  name?: string
  component: Component | (() => Promise<Component>) | null
}

type NavigationGuard = (to: RouteLocation, from: RouteLocation, next: () => void) => void

type RouterOptions = {
  history?: any
  routes: RouteRecord[]
}

type AfterEachHook = (to: RouteLocation, from: RouteLocation) => void

type Router = {
  currentRoute: Ref<RouteLocation>
  push: (path: string) => void
  replace: (path: string) => void
  beforeEach: (guard: NavigationGuard) => void
  afterEach: (hook: AfterEachHook) => void
  install: (app: App) => void
  routeState: RouteLocation
}

const RouterSymbol = Symbol('simple-router')

function normalizePath(path: string) {
  if (!path) return '/'
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1)
  return path
}

function createRouteMatcher(record: RouteRecord) {
  const paramNames: string[] = []
  const pattern = record.path
    .replace(/\//g, '\\/')
    .replace(/:([^/]+)/g, (_, name: string) => {
      paramNames.push(name)
      return '([^/]+)'
    })
  const regex = new RegExp(`^${pattern}$`)
  return { record, regex, paramNames }
}

export function createWebHistory(base = '') {
  return { base }
}

export function createRouter(options: RouterOptions): Router {
  if (!options.routes || options.routes.length === 0) {
    throw new Error('createRouter requires at least one route')
  }

  const matchers = options.routes.map(createRouteMatcher)

  function matchRoute(path: string): RouteLocation {
    const normalized = normalizePath(path)
    for (const matcher of matchers) {
      const match = matcher.regex.exec(normalized)
      if (match) {
        const params: Record<string, string> = {}
        matcher.paramNames.forEach((name, idx) => {
          params[name] = decodeURIComponent(match[idx + 1] ?? '')
        })
        return {
          path: normalized,
          params,
          meta: matcher.record.meta ?? {},
          name: matcher.record.name,
          component: matcher.record.component
        }
      }
    }
    const fallback = matchers[0]!
    return {
      path: fallback.record.path,
      params: {},
      meta: fallback.record.meta ?? {},
      name: fallback.record.name,
      component: fallback.record.component
    }
  }

  const initialRoute = matchRoute(window.location.pathname || '/')

  const routeRef = ref<RouteLocation>(initialRoute)
  const routeState = reactive<RouteLocation>({ ...initialRoute, params: { ...initialRoute.params } })

  const beforeEachGuards: NavigationGuard[] = []
  const afterEachHooks: AfterEachHook[] = []

  function syncRouteState(to: RouteLocation) {
    routeRef.value = to
    routeState.path = to.path
    routeState.name = to.name
    routeState.meta = to.meta
    const newParams: Record<string, string> = { ...to.params }
    Object.keys(routeState.params).forEach((key) => {
      if (!(key in newParams)) {
        delete routeState.params[key]
      }
    })
    Object.assign(routeState.params, newParams)
  }

  function runGuards(to: RouteLocation, from: RouteLocation, done: () => void, index = 0) {
    const guard = beforeEachGuards[index]
    if (!guard) {
      done()
      return
    }
    guard(to, from, () => runGuards(to, from, done, index + 1))
  }

  function navigate(path: string, replace = false, fromPopstate = false) {
    const target = matchRoute(path)
    const from = routeRef.value
    runGuards(target, from, () => {
      if (!fromPopstate) {
        if (replace) {
          window.history.replaceState({}, '', target.path)
        } else {
          window.history.pushState({}, '', target.path)
        }
      }
      const previous = routeRef.value
      syncRouteState(target)
      afterEachHooks.forEach((hook) => hook(target, previous))
    })
  }

  window.addEventListener('popstate', () => {
    navigate(window.location.pathname || '/', true, true)
  })

  const router: Router = {
    currentRoute: routeRef,
    push(path: string) {
      navigate(path, false)
    },
    replace(path: string) {
      navigate(path, true)
    },
    beforeEach(guard: NavigationGuard) {
      beforeEachGuards.push(guard)
    },
    afterEach(hook: AfterEachHook) {
      afterEachHooks.push(hook)
    },
    install(app: App) {
      app.provide(RouterSymbol, router)
      app.component('RouterLink', RouterLink)
      app.component('RouterView', RouterView)
      ;(app.config.globalProperties as any).$router = router
    },
    routeState: routeState
  }

  return router
}

export function useRouter(): Router {
  const router = inject<Router>(RouterSymbol)
  if (!router) {
    throw new Error('No router instance found. Did you forget to call app.use(router)?')
  }
  return router
}

export function useRoute(): RouteLocation {
  const router = useRouter()
  return router.routeState
}

const RouterLink = defineComponent({
  name: 'RouterLink',
  props: {
    to: {
      type: String,
      required: true
    },
    replace: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { slots, attrs }) {
    const router = useRouter()
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.altKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return
      }
      event.preventDefault()
      if (props.replace) {
        router.replace(props.to)
      } else {
        router.push(props.to)
      }
    }

    return () =>
      h(
        'a',
        {
          ...attrs,
          href: props.to,
          onClick
        },
        slots.default ? slots.default() : []
      )
  }
})

const RouterView = defineComponent({
  name: 'RouterView',
  setup(_, { attrs, slots }) {
    const router = useRouter()
    return () => {
      const current = router.currentRoute.value
      const component = current?.component
      if (!component) return null
      return h(component as any, attrs, slots)
    }
  }
})

export { RouterLink, RouterView }
