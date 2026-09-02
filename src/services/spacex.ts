import { type Result,  type APISpaceXResponse } from "../types/api"


export const getSpaceXLaunches = async () => { 
    const res = await fetch("https://ll.thespacedevs.com/2.3.0/launches/?search=SpaceX&limit=12&ordering=net")

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const { results } = await res.json() as APISpaceXResponse
    console.log(results)

    return results
}

export const getLaunchBy = async ({id}: { id: string }) => { 
    const res = await fetch(`https://ll.thespacedevs.com/2.3.0/launches/${id}`)

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const result = await res.json() as Result
    console.log(result)

    return result
}

