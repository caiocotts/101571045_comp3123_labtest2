import { useQuery } from '@tanstack/react-query'
import ApiClient from '../apiClient'

const AlbumList = () => {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['albumList'],
    queryFn: ApiClient.getAlbums,
  })

  if (isPending) {
    return <span>Loading...</span>
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  return (
    <ul>
      {data.map((a) => (
        <li key={a.id}>
          {a.name} by &nbsp;{a.artist}
        </li>
      ))}
    </ul>
  )
}

export default AlbumList
