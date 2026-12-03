import { useEffect, useMemo, useState } from 'react'
import { Subject, debounceTime, distinctUntilChanged, map } from 'rxjs'
import { TextField } from '@mui/material'

type SearchBoxProps = {
  onSearch: (query: string) => void
}

const SearchBox = ({ onSearch }: SearchBoxProps) => {
  const [query, setQuery] = useState('')
  const query$ = useMemo(() => new Subject<string>(), [])

  useEffect(() => {
    const subscription = query$
      .pipe(
        map((q) => q.trim()),
        debounceTime(300),
        distinctUntilChanged(),
      )
      .subscribe(onSearch)

    return () => subscription.unsubscribe()
  }, [query$, onSearch])

  return (
    <TextField
      label="Search albums"
      variant="outlined"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value)
        query$.next(e.target.value)
      }}
      className="w-96"
    />
  )
}

export default SearchBox
