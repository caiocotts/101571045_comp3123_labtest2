import type { Album } from './model'
import { type GetAlbumList2Response } from './model/getAlbumList2Response'

const apiKey: string = import.meta.env.VITE_API_KEY
const baseURL = new URL('https://demo.navidrome.org/rest')
const baseParams = `apiKey=${apiKey}&v=1.16.1&c=labtest2&f=json`

class ApiError extends Error {
  public status: number
  public body: unknown
  constructor(status: number, body: unknown) {
    super(`HTTP ${status}`)
    this.status = status
    this.body = body
  }
}

const request = async <T>(path: string, ...params: string[]): Promise<T> => {
  const res = await fetch(assembleRequestUrl(path, ...params))
  const body = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, body)
  return body as T
}

const assembleRequestUrl = (path: string, ...params: string[]): URL =>
  new URL(`${baseURL}${path}?${params.join('&')}&${baseParams}`)

class ApiClient {
  static async getAlbums(): Promise<Album[]> {
    const res = await request<GetAlbumList2Response>('/getAlbumList2', 'type=alphabeticalByName')
    return res['subsonic-response'].albumList2.album
  }

  static getCoverArtUrl(id: string): string {
    return assembleRequestUrl('/getCoverArt', 'size=50', `id=${id}`).toString()
  }
}
export default ApiClient
