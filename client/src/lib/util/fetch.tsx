export function fetchCached(url: string) {
	const cachedStr = localStorage.getItem(url)

	if (cachedStr) {
		const cashed = JSON.parse(cachedStr)
		return cashed
	}

	return null
}

export function setCached(url: string, data: unknown) {
	localStorage.setItem(url, JSON.stringify(data))
}
