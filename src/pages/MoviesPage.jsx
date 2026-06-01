import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'

function MoviesPage() {
    const [movies] = useState(initialMovies)

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Movies</h1>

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
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage