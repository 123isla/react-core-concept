import Book from './Book';
export default function Library({books}){
    return(
        <div>
            <h2>Hello Brother how are you</h2>
            <p>Books collection:{books.length}</p>
            <p>Adress:</p>
            <ul>
                {
                    books.map(book=><Book key={book.id} book={book}></Book>)
                }
            </ul>
        </div>
    )
}