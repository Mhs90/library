import './style.css'
import Layout from '../../../components/Layout'
import Link from 'next/link';

async function getBooks(category) {
    const res = await fetch(
        `http://localhost:5000/books?category=${category}`
    );
    return res.json();
}

export default async function BooksListPage({ params }) {
    const { slug } = await params;
    const data = await getBooks(slug);
    return (
        <Layout>
            <div className="library">
                <h1>Books</h1>
                <div className="books-grid">
                    {data.map((book) => (
                        <Link href={`/categories/${slug}/${book.title}`} key={book.id}> <div className="book-item">
                            <img src={book.image}
                                alt={book.title} />
                            <div>
                                <h3>{book.title}</h3>
                                <p>
                                    {book.author}
                                </p>
                            </div>
                        </div></Link>
                    ))}
                </div>
            </div >
        </Layout >
    )
}