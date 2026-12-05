import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Books = () => {

    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios.get("https://openlibrary.org/search.json?q=programming")
            .then((result) => {
                console.log(result.data);
                setBooks(result.data.docs);
                setLoading(false);
            })

    }, [])

    return (
        <div>
            <h1>Books page</h1>

            {loading && <p>Loading...</p>}

            {books.map((book) => {

                const id = book.key.split('/').pop();

                return (
                    <div key={book.key}>

                        <Link to={`/books/${id}`}>
                            <h3>{book.title}</h3>
                        </Link>

                        <p>{book.author_name[0]}</p>

                        {book.cover_i ?
                            <img
                                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                alt={book.title}
                            />
                            :
                            <p>No cover</p>
                        }

                    </div>
                );
            })}

        </div>
    );
}

export default Books;