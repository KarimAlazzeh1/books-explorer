import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const BookDetails = () => {

    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        axios.get(`https://openlibrary.org/works/${id}.json`)
            .then((result) => {
                console.log(result.data);
                setBook(result.data);
                setLoading(false);
            })

    }, [id])

    return (
        <div>

            {loading && <p>Loading...</p>}

            {book && (
                <div>

                    <h1>{book.title}</h1>

                    <p>
                        {book.description ?
                            typeof book.description === "string" ?
                                book.description
                                :
                                book.description.value
                            :
                            "No description available."
                        }
                    </p>

                    {book.covers && book.covers.length > 0 ?
                        <img
                            src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                            alt={book.title}
                        />
                        :
                        <p>No cover</p>
                    }

                </div>
            )}

            <Link to="/books">Back to Books</Link>

        </div>
    );
}

export default BookDetails;