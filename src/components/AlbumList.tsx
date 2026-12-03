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

const AlbumList = () => {
  const {
    data: albums,
    isPending,
    isError,
    error,
  } = useQuery({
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
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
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
            <TableRow key={album.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              <TableCell component="th" scope="row">
                <img src={ApiClient.getCoverArtUrl(album.coverArt)}></img>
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
