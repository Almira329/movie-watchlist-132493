import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'

function MoviesPage() {
    const [movies, setMovies] = useState(initialMovies)

    const [form, setForm] = useState({
        title: '',
        director: '',
        genre: '',
        watched: false
    })

    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setForm({
            ...form,
            [name]: type === 'checkbox' ? checked : value
        })
    }

    const addMovie = (e) => {
        e.preventDefault()

        if (form.title.trim() === '' || form.director.trim() === '') {
            setMessage('Title and director are required')
            return
        }

        const newMovie = {
            id: Date.now(),
            title: form.title,
            director: form.director,
            genre: form.genre,
            watched: form.watched
        }

        setMovies([...movies, newMovie])

        setForm({
            title: '',
            director: '',
            genre: '',
            watched: false
        })

        setMessage('Movie added successfully')
    }

    const toggleWatched = (id) => {
        const updatedMovies = movies.map((movie) => {
            if (movie.id === id) {
                return {
                    ...movie,
                    watched: !movie.watched
                }
            }

            return movie
        })

        setMovies(updatedMovies)
    }

    const deleteMovie = (id) => {
        const filteredMovies = movies.filter((movie) => movie.id !== id)

        setMovies(filteredMovies)
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Movies</h1>

            <form
                onSubmit={addMovie}
                className="bg-gray-100 p-4 rounded mb-6 max-w-md"
            >
                <h2 className="text-xl font-bold mb-4">Add Movie</h2>

                {message && (
                    <p className="mb-3 text-blue-600">
                        {message}
                    </p>
                )}

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={form.title}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="text"
                    name="director"
                    placeholder="Director"
                    value={form.director}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="text"
                    name="genre"
                    placeholder="Genre"
                    value={form.genre}
                    onChange={handleChange}
                    className="border p-2 rounded w-full mb-3"
                />

                <label className="flex gap-2 items-center mb-3">
                    <input
                        type="checkbox"
                        name="watched"
                        checked={form.watched}
                        onChange={handleChange}
                    />
                    Watched
                </label>

                <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Add Movie
                </button>
            </form>

            <div className="grid gap-4">
                {movies.map((movie) => (
                    <div
                        key={movie.id}
                        className="border rounded p-4 shadow bg-white"
                    >
                        <h2 className="text-xl font-bold text-gray-900">
                            {movie.title}
                        </h2>

                        <p className="text-gray-700">
                            Director: {movie.director}
                        </p>

                        <p className="text-gray-700">
                            Genre: {movie.genre}
                        </p>

                        <p className="text-gray-700">
                            Status: {movie.watched ? 'Watched' : 'Not watched'}
                        </p>

                        <div className="flex gap-3 mt-4">
                            <button
                                onClick={() => toggleWatched(movie.id)}
                                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                            >
                                Toggle Watched
                            </button>

                            <button
                                onClick={() => deleteMovie(movie.id)}
                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage