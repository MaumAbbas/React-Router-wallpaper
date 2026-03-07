import { useDispatch, useSelector } from "react-redux"
import { setError, setLoading, setResults, clearResults } from '../redux/features/searchSlice'
import { fetchPhotos, fetchVedios, fetchGifs } from '../api/mediaApi'
import { useEffect } from "react"

function ResultGrid() {
    const dispatch = useDispatch()
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)

    useEffect(() => {
        if (!query.trim()) {
            dispatch(clearResults())
            return
        }

        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []

                if (activeTab === 'photos') {
                    const response = await fetchPhotos(query)
                    data = response.results || []
                } else if (activeTab === 'vedios') {
                    const response = await fetchVedios(query)
                    data = response.videos || []
                } else if (activeTab === 'gifs') {
                    const response = await fetchGifs(query)
                    data = response.data || []
                }

                dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.message || 'Failed to fetch results'))
            }
        }

        getData()
    }, [query, activeTab, dispatch])

    if (loading) return <div className="p-6">Loading...</div>
    if (error) return <div className="p-6 text-red-600">{error}</div>

    return (
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {results.map((item) => {
                if (activeTab === 'photos') {
                    return (
                        <img
                            key={item.id}
                            src={item.urls?.small}
                            alt={item.alt_description || 'photo'}
                            className="w-full h-48 object-cover rounded"
                        />
                    )
                }

                if (activeTab === 'vedios') {
                    return (
                        <video
                            key={item.id}
                            controls
                            src={item.video_files?.[0]?.link}
                            className="w-full h-48 object-cover rounded"
                        />
                    )
                }

                return (
                    <img
                        key={item.id}
                        src={item.images?.fixed_height?.url}
                        alt={item.title || 'gif'}
                        className="w-full h-48 object-cover rounded"
                    />
                )
            })}
        </div>
    )
}

export default ResultGrid
