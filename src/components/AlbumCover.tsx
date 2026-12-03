import { Box, CircularProgress } from '@mui/material'
import { useState } from 'react'
import ApiClient from '../apiClient'

type AlbumCoverProps = {
  coverId: string
}

const Status = {
  loading: 0,
  loaded: 1,
  error: 2,
}
const AlbumCover = ({ coverId }: AlbumCoverProps) => {
  const [status, setStatus] = useState(Status.loading)

  return (
    <Box className="relative w-14 h-14">
      {status === Status.loading && (
        <Box className="absolute inset-0 grid place-items-center">
          <CircularProgress aria-label="Loading…" />
        </Box>
      )}

      {status === Status.error ? (
        <></>
      ) : (
        <img
          src={ApiClient.getCoverArtUrl(coverId)}
          loading="lazy"
          onLoad={() => setStatus(Status.loaded)}
          onError={() => setStatus(Status.error)}
        ></img>
      )}
    </Box>
  )
}

export default AlbumCover
