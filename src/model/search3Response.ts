import type { Album } from './album'
import type { SubsonicResponse } from './subsonicResponse'

type Search3Response = SubsonicResponse<{
  searchResult3: {
    album?: Album[]
  }
}>

export { type Search3Response }
