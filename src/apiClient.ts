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
  const res = await fetch(`${baseURL}${path}?${params.map((p) => `${p}&`).join(',')}${baseParams}`)
  const body = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, body)
  return body as T
}

class ApiClient {
  static async getAlbums(): Promise<Album[]> {
    const res = await request<GetAlbumList2Response>('/getAlbumList2', 'type=alphabeticalByName')
    console.log(res)

    return res['subsonic-response'].albumList2.album
  }
}
export default ApiClient
