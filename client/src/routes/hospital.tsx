import { createFileRoute } from '@tanstack/react-router'
import { HospitalMain } from '@lib/comp/HospitalMain'

export const Route = createFileRoute('/hospital')({
	component: HospitalMain,
})
