import type { Album } from './album'
import type { SubsonicResponse } from './subsonicResponse'

type GetAlbumList2Response = SubsonicResponse<{
  albumList2: {
    album: Album[]
  }
}>

export { type GetAlbumList2Response }
