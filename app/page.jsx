import Link from "next/link"
import Layout from '../components/Layout'
import './style.css'

export default function HomePage() {
    return (
        <Layout>
            <section className="hero">
                <h1>Find Your Next Favorite Book</h1>
                <p>
                    Discover thousands of books from different categories.
                </p>
                <h3>Some Of Categories</h3>
            </section>
            <main className="container">
                <div className="categories">

                    <Link href="/categories/Programming"><div className="category-card">
                        <span>💻</span>
                        <h3>Programming</h3>
                    </div></Link>

                    <Link href="/categories/Artificial Intelligence"><div className="category-card">
                        <span>🤖</span>
                        <h3>Artificial Intelligence</h3>
                    </div></Link>

                    <Link href="/categories/Business"><div className="category-card">
                        <span>💼</span>
                        <h3>Business</h3>
                    </div></Link>

                    <Link href="/categories/Psychology"><div className="category-card">
                        <span>🧠</span>
                        <h3>Psychology</h3>
                    </div></Link>

                    <Link href="/categories/History"><div className="category-card">
                        <span>📜</span>
                        <h3>History</h3>
                    </div></Link>

                    <Link href="/categories/Fiction"><div className="category-card">
                        <span>📖</span>
                        <h3>Fiction</h3>
                    </div></Link>

                </div>
            </main>
        </Layout>
    )
}
