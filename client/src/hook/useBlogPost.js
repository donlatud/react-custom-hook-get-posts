import { useEffect, useState } from "react";
import axios from "axios";

function useBlogPost() {
    const [state,setState] = useState({
        posts: [],
        isLoading: false,
        isError: false
    })

    useEffect(() => {
        const getData = async () => {
            setState((p) => ({...p,isLoading: true, isError: false}))
            try {
                const response = await axios("http://localhost:4000/posts")
                setState({ posts: response.data.data, isLoading: false, isError: false });
            } catch (error) {
                setState({ posts: [], isLoading: false, isError: true });
            } 

        };

        getData()
    },[])

    return state
}

export default useBlogPost