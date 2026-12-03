import { useState } from 'react'
import { Box } from '@mui/material'
import AlbumList from './AlbumList'
import SearchBox from './SearchBox'

const MainScreen = () => {
  const [search, setSearch] = useState('')

  return (
    <Box className="m-5 flex flex-col gap-6">
      <SearchBox onSearch={setSearch} />
      <AlbumList search={search} />
    </Box>
  )
}

export default MainScreen
