import './style.css'
import Layout from '../../../../components/Layout'

async function getBookDetails(id) {
    const res = await fetch(
        `http://localhost:5000/books?title=${id}`
    );
    const data = await res.json()
    return data[0];
}

export default async function page({ params }) {
    const { id } = await params;
    const data = await getBookDetails(id);
    return (
        <Layout>
            <div className="book-details">
                <div className="book-cover">
                    <img src={data.image} alt="Book Cover" />
                </div>
                <div className="book-info">
                    <span className="category">{data.category}</span>
                    <h1>{data.title}</h1>
                    <h3>{data.author}</h3>
                    <p className="description">
                        {data.description}
                    </p>
                </div>
            </div>
        </Layout>
    )
}
