import Link from "next/link"
import Layout from '../../components/Layout'
import './style.css'

export default function CategoriesPage() {
    return (
        <Layout>
            <div className="categories-grid">

                <Link href="/categories/Programming"><div className="category-card">
                    <div className="icon">💻</div>
                    <h2>Programming</h2>
                </div></Link>

                <Link href="/categories/Artificial Intelligence"><div className="category-card">
                    <div className="icon">🤖</div>
                    <h2>Artificial Intelligence</h2>
                </div></Link>

                <Link href="/categories/Data Science"><div className="category-card">
                    <div className="icon">📊</div>
                    <h2>Data Science</h2>
                </div></Link>

                <Link href="/categories/Cybersecurity"><div className="category-card">
                    <div className="icon">🔒</div>
                    <h2>Cybersecurity</h2>
                </div></Link>

                <Link href="/categories/Business"><div className="category-card">
                    <div className="icon">💼</div>
                    <h2>Business</h2>
                </div></Link>

                <Link href="/categories/Finance"><div className="category-card">
                    <div className="icon">💰</div>
                    <h2>Finance</h2>
                </div></Link>

                <Link href="/categories/Psychology"><div className="category-card">
                    <div className="icon">🧠</div>
                    <h2>Psychology</h2>
                </div></Link>

                <Link href="/categories/Science"><div className="category-card">
                    <div className="icon">🧪</div>
                    <h2>Science</h2>
                </div></Link>

                <Link href="/categories/History"><div className="category-card">
                    <div className="icon">📜</div>
                    <h2>History</h2>
                </div></Link>

                <Link href="/categories/Education"><div className="category-card">
                    <div className="icon">🎓</div>
                    <h2>Education</h2>
                </div></Link>

                <Link href="/categories/Health"><div className="category-card">
                    <div className="icon">🏥</div>
                    <h2>Health</h2>
                </div></Link>

                <Link href="/categories/Philosophy"><div className="category-card">
                    <div className="icon">🏛️</div>
                    <h2>Philosophy</h2>
                </div></Link>

                <Link href="/categories/Travel"><div className="category-card">
                    <div className="icon">✈️</div>
                    <h2>Travel</h2>
                </div></Link>

                <Link href="/categories/Biography"><div className="category-card">
                    <div className="icon">👤</div>
                    <h2>Biography</h2>
                </div></Link>

                <Link href="/categories/Fiction"><div className="category-card">
                    <div className="icon">📖</div>
                    <h2>Fiction</h2>
                </div></Link>

                <Link href="/categories/Fantasy"><div className="category-card">
                    <div className="icon">🐉</div>
                    <h2>Fantasy</h2>
                </div></Link>

                <Link href="/categories/Science Fiction"><div className="category-card">
                    <div className="icon">🚀</div>
                    <h2>Science Fiction</h2>
                </div></Link>

                <Link href="/categories/Mystery"><div className="category-card">
                    <div className="icon">🕵️</div>
                    <h2>Mystery</h2>
                </div></Link>

                <Link href="/categories/Romance"><div className="category-card">
                    <div className="icon">❤️</div>
                    <h2>Romance</h2>
                </div></Link>

            </div>
        </Layout>
    )
}
