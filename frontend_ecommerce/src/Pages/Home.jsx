import ProductList from "../components/ProductList";
import { motion } from "motion/react";

export default function Home(){


    return(
        <div className="Page">
            <div className="home-hero">
                <motion.h1 className="home-title"
                 initial={{opacity:0, y:60}}
                animate= {{opacity:1, y:0}}
                transition= {{duration:0.8}}
                >
                    Welcome to Dripzone
                </motion.h1>
                <p className="home-subtitle">
                    Take your style to the next level without Breaking the bank
                </p>
            </div>
           <ProductList />
        
        </div>
    )
}
