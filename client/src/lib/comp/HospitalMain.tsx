import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useState, type Dispatch, type SetStateAction } from 'react'
import { Fragment } from 'react/jsx-runtime'
import { Button } from '@base-ui-components/react/button'

import { fetchHospitals, type Hospital } from './hospitalLib'

// TODO move to context
const queryClient = new QueryClient()

export function HospitalMain() {
	return (
		<QueryClientProvider client={queryClient}>
			<HospitalList />
		</QueryClientProvider>
	)
}

function HospitalSearch(props: HospitalSearchProps) {
	const { searchState, setSearchState } = props
	return (
		<div className="p-4 m-4">
			<input
				placeholder="Search hospitals..."
				className="h-10 w-full max-w-64 rounded-md border border-gray-200 pl-3.5 text-base text-gray-900 focus:outline focus:outline-2 focus:-outline-offset-1 focus:outline-blue-800"
				name="fulltext"
				value={searchState.fulltext}
				onChange={e => {
					const { value } = e.target
					setSearchState(st => ({ ...st, fulltext: value }))
				}}
			/>
		</div>
	)
}

const SEARCH_STATE_INIT: SearchState = { fulltext: '' }

function HospitalList(props: unknown) {
	const [searchState, setSearchState] = useState(SEARCH_STATE_INIT)

	const query = useInfiniteQuery({
		queryKey: ['hospitals', searchState],
		queryFn: async ({ pageParam }) => fetchHospitals({ pageParam, ...searchState }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, pages) => lastPage.nextPageParam,
	})
	const { status, data, error, fetchNextPage } = query

	if (status === 'pending') {
		return <span>Loading...</span>
	}

	if (status === 'error') {
		return <span>Error: {error.message}</span>
	}

	return (
		<>
			<HospitalSearch searchState={searchState} setSearchState={setSearchState} />

			<div className="grid grid-cols-[repeat(2,50%)] gap-4 p-4 m-4">
				{data.pages.map((page, idx) => (
					<Fragment key={idx}>
						{page.data.map(h => (
							<Fragment key={h.id}>
								<HospitalItem {...h} />
							</Fragment>
						))}
					</Fragment>
				))}
			</div>
			<div className="flex items-center justify-center">
				<Button
					// TODO raw TW disgusting as expected
					className="flex items-center justify-center h-10 px-3.5 m-0 outline-0 border border-gray-200 rounded-md bg-gray-50 font-inherit text-base font-medium leading-6 text-gray-900 select-none hover:data-[disabled]:bg-gray-50 hover:bg-gray-100 active:data-[disabled]:bg-gray-50 active:bg-gray-200 active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)] active:border-t-gray-300 active:data-[disabled]:shadow-none active:data-[disabled]:border-t-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-800 focus-visible:-outline-offset-1 data-[disabled]:text-gray-500"
					onClick={() => fetchNextPage()}
				>
					Show more
				</Button>
			</div>
		</>
	)
}

function HospitalItem(props: Hospital) {
	const { id, name, address } = props

	return (
		<a href={`/hospitals/${id}`}>
			<div className="bg-gray-100 p-4 rounded hover:bg-gray-200">
				<h2>{name}</h2>
				<p>
					{address.street}
					<br />
					{address.city}
					<br />
					{address.zip}
				</p>
			</div>
		</a>
	)
}

type SearchState = {
	fulltext: string
}

type HospitalSearchProps = {
	searchState: SearchState
	setSearchState: Dispatch<SetStateAction<SearchState>>
}
