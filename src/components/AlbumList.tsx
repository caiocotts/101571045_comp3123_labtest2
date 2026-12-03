import { useQuery } from '@tanstack/react-query'
import ApiClient from '../apiClient'
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import AlbumCover from './AlbumCover'

type AlbumListProps = {
  search: string
}

const AlbumList = ({ search }: AlbumListProps) => {
  const {
    data: albums,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['albumList', search],
    queryFn: ({ signal }) =>
      search ? ApiClient.searchAlbums(search, signal) : ApiClient.getAlbums(),
  })

  if (isPending) {
    return <span>Loading...</span>
  }

  if (isError) {
    return <span>Error: {error.message}</span>
  }

  return (
    <TableContainer component={Paper}>
      <Table aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Cover</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Album Artist</TableCell>
            <TableCell>Genre</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {albums.map((album) => (
            <TableRow key={album.id}>
              <TableCell component="th" scope="row">
                <AlbumCover coverId={album.coverArt} />
              </TableCell>
              <TableCell>{album.name}</TableCell>
              <TableCell>{album.artist}</TableCell>
              <TableCell>{album.genre}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}

export default AlbumList
