export const RANDOM_USERS_API_URL = 'https://api.freeapi.app/api/v1/public/randomusers'

export type RandomUserApi = {
  gender: 'male' | 'female'
  name: {
    title: string
    first: string
    last: string
  }
  location: {
    street: {
      number: number
      name: string
    }
    city: string
    state: string
    country: string
    postcode: number | string
    coordinates: {
      latitude: string
      longitude: string
    }
    timezone: {
      offset: string
      description: string
    }
  }
  email: string
  login: {
    uuid: string
    username: string
  }
  dob: {
    date: string
    age: number
  }
  registered: {
    date: string
    age: number
  }
  phone: string
  cell: string
  id: number
  picture: {
    large: string
    medium: string
    thumbnail: string
  }
  nat: string
}

export type RandomUsersPagePayload = {
  page: number
  limit: number
  totalPages: number
  previousPage: boolean
  nextPage: boolean
  totalItems: number
  currentPageItems: number
  data: RandomUserApi[]
}

export type RandomUsersResponse = {
  statusCode: number
  data: RandomUsersPagePayload
  message: string
  success: boolean
}

export type UserProfile = {
  id: string
  apiId: number
  fullName: string
  firstName: string
  lastName: string
  email: string
  phone: string
  cell: string
  gender: 'male' | 'female'
  country: string
  city: string
  state: string
  street: string
  postcode: string
  age: number
  picture: string
  username: string
  title: string
  nat: string
  timezone: string
  coordinates: {
    latitude: string
    longitude: string
  }
  registeredAt: string
  dateOfBirth: string
}

export type RandomUsersPageResult = {
  users: UserProfile[]
  page: number
  totalPages: number
  totalItems: number
  hasMore: boolean
}

function normalizeUser(user: RandomUserApi): UserProfile {
  return {
    id: user.login.uuid,
    apiId: user.id,
    fullName: `${user.name.title} ${user.name.first} ${user.name.last}`.trim(),
    firstName: user.name.first,
    lastName: user.name.last,
    email: user.email,
    phone: user.phone,
    cell: user.cell,
    gender: user.gender,
    country: user.location.country,
    city: user.location.city,
    state: user.location.state,
    street: `${user.location.street.number} ${user.location.street.name}`,
    postcode: String(user.location.postcode),
    age: user.dob.age,
    picture: user.picture.large,
    username: user.login.username,
    title: user.name.title,
    nat: user.nat,
    timezone: `${user.location.timezone.offset} ${user.location.timezone.description}`,
    coordinates: {
      latitude: user.location.coordinates.latitude,
      longitude: user.location.coordinates.longitude,
    },
    registeredAt: user.registered.date,
    dateOfBirth: user.dob.date,
  }
}

export async function fetchRandomUsers(
  page: number,
  limit: number,
  signal?: AbortSignal,
): Promise<RandomUsersPageResult> {
  const url = new URL(RANDOM_USERS_API_URL)
  url.searchParams.set('page', String(page))
  url.searchParams.set('limit', String(limit))

  const response = await fetch(url.toString(), { signal })

  if (!response.ok) {
    throw new Error(`Unable to fetch users (${response.status})`)
  }

  const payload = (await response.json()) as RandomUsersResponse

  if (!payload.success || !payload.data) {
    throw new Error(payload.message || 'Unexpected API response')
  }

  return {
    users: payload.data.data.map(normalizeUser),
    page: payload.data.page,
    totalPages: payload.data.totalPages,
    totalItems: payload.data.totalItems,
    hasMore: payload.data.nextPage,
  }
}