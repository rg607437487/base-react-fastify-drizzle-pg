import { fetchCached, setCached } from '@lib/util/fetch'
import * as z from 'zod'

const USE_LOCAL_CACHE = false

export async function fetchHospitals(optsArg: FetchHospitalsOpts) {
	const opts = hospitalOpts(optsArg)
	const url = hospitalsURL(opts)

	if (USE_LOCAL_CACHE) {
		const cached = fetchCached(url) as ReturnType<typeof parseHospitals> | null
		if (cached) {
			return cached
		}
	}

	const resp = await fetch(url)

	if (!resp.ok) {
		throw new Error('Fetch failed (getHospitals)')
	}

	const data = await resp.json()
	const parsed = parseHospitals(data, opts)

	if (USE_LOCAL_CACHE) {
		setCached(url, parsed)
	}

	return parsed
}

const hospitalSch = z.object({
	id: z.number(),
	name: z.string(),
	address: z.object({
		street: z.string(),
		city: z.string(),
		zip: z.string(),
	}),
})

export type Hospital = z.infer<typeof hospitalSch>

const hospitalsResponseSch = z.object({
	'hydra:member': z.array(hospitalSch),
	'hydra:totalItems': z.number(),
})

function parseHospitals(data: unknown, opts: StrictFetchHospitalsOpts) {
	const { pageParam, itemsPerPage } = opts

	const parsed = hospitalsResponseSch.parse(data)

	// FUTURE catch and toast parse errors

	const items = parsed['hydra:member']
	const totalItems = parsed['hydra:totalItems']

	const fetchedSoFar = (pageParam - 1) * itemsPerPage + items.length
	const nextPageParam = fetchedSoFar < totalItems ? pageParam + 1 : null

	return {
		data: items,
		totalItems,
		nextPageParam,
	}
}

function hospitalsURL(opts: StrictFetchHospitalsOpts) {
	const { fulltext, pageParam, itemsPerPage } = opts

	const URL_BASE = 'https://moj.agel.sk/api/v1/public'
	const URL_API = URL_BASE + '/hospitals'
	const URL_SEARCH = `fulltext=${fulltext}&visibleOnHomepage=1&page=${pageParam}&itemsPerPage=${itemsPerPage}`

	const URL = URL_API + '?' + URL_SEARCH

	return URL
}

function hospitalOpts(opts: FetchHospitalsOpts) {
	const toURIComponent = (v: unknown) => encodeURIComponent(String(v))

	const optsSch = z.object({
		fulltext: z.preprocess(toURIComponent, z.string()),
		pageParam: z.number().int().min(0).max(99),
	})

	// FUTURE catch and toast parse errors

	const parsedOpts = optsSch.parse(opts)

	return {
		...parsedOpts,
		itemsPerPage: 2,
	}
}

type FetchHospitalsOpts = {
	fulltext: string
	pageParam: number
	itemsPerPage?: number
}

type StrictFetchHospitalsOpts = Omit<FetchHospitalsOpts, 'itemsPerPage'> & {
	itemsPerPage: number
}
