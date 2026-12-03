type SubsonicBase = {
  status: string
  version: string
  type: string
  serverVersion: string
  openSubsonic: boolean
}

type SubsonicResponse<T = {}> = {
  'subsonic-response': SubsonicBase & T
}

export { type SubsonicResponse }
