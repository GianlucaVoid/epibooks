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
    <div>
      <h4>Recensioni</h4>
      <CommentList comments={comments} />
      <AddComment asin={asin} />
    </div>
  )
}

export default CommentArea