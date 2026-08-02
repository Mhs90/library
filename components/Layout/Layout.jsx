import Header from '../Header'
import Footer from '../Footer/Footer'

export default function index({ children }) {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    )
}
