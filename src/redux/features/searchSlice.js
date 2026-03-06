import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    //all states related to search will be inside the seach slice  and we will set the initail states of each inside this
    initialState: {
        //the search query of user
        query: '',
        //which tab user is currently in like photo tab show photos vedio tab show photo
        activeTab: 'photos',
        //The result from api will be store her 
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload
        },
        setActiveTabs(state, action) {
            state.activeTab = action.payload
        },
        setResults(state, action) {
            state.results = action.payload
            state.loading = false
        },
        setLoading(state) {
            state.loading = true
            state.error = null
        },
        setError(state, action) {
            state.error = action.payload
            state.loading = false
        },
        clearResults(state) {
            state.results = []
        }
    }

});
export const {
    setQuery,
    setActiveTabs,
    setError,
    setLoading,
    setResults,
    clearResults
} = searchSlice.actions


export default searchSlice.reducer;