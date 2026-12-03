type Album = {
  id: string
  name: string
  version: string
  artist: string
  year: number
  coverArt: string
  starred: string
  duration: number
  playCount: number
  genre: string
  created: string
  artistId: string
  songCount: number
  played: string
  userRating: number
  recordLabels: Array<{
    name: string
  }>
  musicBrainzId: string
  genres: Array<{
    name: string
  }>
  artists: Array<{
    id: string
    name: string
  }>
  displayArtist: string
  releaseTypes: Array<string>
  moods: Array<string>
  sortName: string
  originalReleaseDate: {
    year: number
    month: number
    day: number
  }
  releaseDate: {
    year: number
    month: number
    day: number
  }
  isCompilation: boolean
  explicitStatus: string
  discTitles: Array<{
    disc: number
    title: string
    coverArt: string
  }>
}

export { type Album }
