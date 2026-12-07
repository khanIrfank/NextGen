import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineHome, HiOutlineArrowLeft } from "react-icons/hi";
import BackgroundFX from "../common/BackgroundFX";
import Button from "../common/Button";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 bg-abyss overflow-hidden">
      <BackgroundFX variant="dense" />

      <div className="relative text-center max-w-xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[7rem] md:text-[10rem] font-heading font-extrabold leading-none text-gradient select-none"
        >
          404
        </motion.h1>

        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 mx-auto -mt-6 mb-6 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl"
        >
          <span className="font-heading font-bold text-3xl text-abyss">M</span>
        </motion.div>

        <h2 className="text-2xl md:text-3xl font-bold font-heading mb-3">
          This page drifted off the ecosystem
        </h2>
        <p className="text-muted mb-10">
          The page you're looking for doesn't exist or may have been moved. Let's get you
          back to solid ground.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button as={Link} to="/">
            <HiOutlineHome /> Back to Home
          </Button>
          <Button variant="outline" as="button" onClick={() => window.history.back()}>
            <HiOutlineArrowLeft /> Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
