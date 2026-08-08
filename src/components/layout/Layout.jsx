import { motion } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <motion.main
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.main>
      <Footer />
    </>
  )
}
