import { useEffect, useState } from 'react'
import CommentList from './CommentList'
import AddComment from './AddComment'

function CommentArea({ asin }) {
    const [comments, setComments] = useState([])

    useEffect(() => {
        if (!asin) {
            setComments([])
            return
        }

        fetch(`https://striveschool-api.herokuapp.com/api/books/${asin}/comments/`, {
            headers: {
                Authorization: 'Bearer YOUR_TOKEN',
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setComments(data)
            })
            .catch((err) => {
                console.log(err)
            })
    }, [asin])

    return (
        <div className="side-panel">
            <h3 className="mb-3">Recensioni</h3>

            {!asin && <p>Seleziona un libro per vedere le recensioni.</p>}

            {asin && (
                <>
                    <div className="comments-scroll">
                        <CommentList comments={comments} />
                    </div>

                    <AddComment asin={asin} />
                </>
            )}
        </div>
    )
}

export default CommentArea