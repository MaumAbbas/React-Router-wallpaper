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
                if (activeTab == "photos") {
                    const res = await fetchPhotos(query)

                    data = res.results.map((item, idx) => ({
                        id: item.id,
                        src: item.urls.full,
                        title: item.alt_description,
                        type: 'photo',
                        thumbnail: item.urls.small,
                        url: item.links.html

                    }

                    ))
                    console.log(data)
                }
                if (activeTab == "vedios") {
                    const res = await fetchVedios(query)
                    data = res.videos.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.user.name || 'video',
                        thumbnail: item.image,
                        src: item.video_files[0].link,
                        url: item.url
                    }))
                    console.log(data)


                }
                if (activeTab == "gifs") {
                    const res = await fetchGifs(query)
                    data = res.data.map((item)=>({
                        id: item.id,
                        title: item.title || "GIF",
                        type: item.type,
                        thumbnail: item.images.fixed_width_small.url,
                        src: item.images.original.url,
                        url: item.url
                    }))
                    console.log(data)
                }
                //this will also set the loading false
                dispatch(setResults(data))

            } catch (error) {
                dispatch(setError(error.message))
            }
        }



        getData()
    }, [query, activeTab, dispatch])

     if (loading) return <div className="p-6">Loading...</div>
    if (error) return <div className="p-6 text-red-600">{error}</div>

    return (
        <div></div>
    )
}

export default ResultGrid
