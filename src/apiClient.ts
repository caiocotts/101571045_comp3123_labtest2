import type { Album, Search3Response } from './model'
import { type GetAlbumList2Response } from './model/getAlbumList2Response'

const apiKey: string = import.meta.env.VITE_API_KEY
const baseURL = new URL('https://demo.navidrome.org/rest')
const baseParams = `apiKey=${apiKey}&v=1.16.1&c=labtest2&f=json`

class ApiError extends Error {
  public status: number
  public body: unknown
  constructor(status: number, body: unknown, message = `HTTP ${status}`) {
    super(message)
    this.status = status
    this.body = body
  }
}

type SubsonicFailure = {
  'subsonic-response'?: { status?: string; error?: { message?: string } }
}

const request = async <T>(
  path: string,
  params: string[] = [],
  signal?: AbortSignal,
): Promise<T> => {
  const res = await fetch(assembleRequestUrl(path, ...params), { signal })
  const body = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, body)

  const envelope = (body as SubsonicFailure | null)?.['subsonic-response']
  if (envelope?.status === 'failed') {
    throw new ApiError(res.status, body, envelope.error?.message ?? 'Subsonic request failed')
  }
  return body as T
}

const assembleRequestUrl = (path: string, ...params: string[]): URL =>
  new URL(`${baseURL}${path}?${params.join('&')}&${baseParams}`)

class ApiClient {
  static async getAlbums(): Promise<Album[]> {
    const res = await request<GetAlbumList2Response>('/getAlbumList2', ['type=alphabeticalByName'])
    return res['subsonic-response'].albumList2.album
  }

  static async searchAlbums(query: string, signal?: AbortSignal): Promise<Album[]> {
    const res = await request<Search3Response>(
      '/search3',
      [`query=${encodeURIComponent(query)}`, 'artistCount=0', 'albumCount=50', 'songCount=0'],
      signal,
    )
    return res['subsonic-response'].searchResult3.album ?? []
  }

  static getCoverArtUrl(id: string): string {
    return assembleRequestUrl('/getCoverArt', 'size=50', `id=${id}`).toString()
  }
}
export default ApiClient
