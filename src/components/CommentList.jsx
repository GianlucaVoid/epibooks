import SingleComment from './SingleComment'

function CommentList({ comments }) {
    return (
        <div>
            {comments.slice(0, 5).map((comment) => (
                <SingleComment key={comment._id} comment={comment} />
            ))}
        </div>
    )
}

export default CommentList