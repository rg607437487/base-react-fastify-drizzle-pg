import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { assert } from '@lib/util/assert.tsx'

import './index.css'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router
	}
}

const rootEl = document.getElementById('root')
assert(rootEl, 'Root element not found')

const root = createRoot(rootEl)

root.render(
	<StrictMode>
		{/* <App /> */}
		<RouterProvider router={router} />
	</StrictMode>,
)
