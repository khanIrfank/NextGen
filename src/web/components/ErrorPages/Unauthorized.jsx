import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineLockClosed, HiOutlineHome, HiOutlineLogin } from "react-icons/hi";
import BackgroundFX from "../common/BackgroundFX";
import Button from "../common/Button";

export default function Unauthorized() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 bg-abyss overflow-hidden">
      <BackgroundFX variant="dense" />

      <div className="relative text-center max-w-xl">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
          className="w-24 h-24 mx-auto mb-8 rounded-3xl glass glow-border flex items-center justify-center text-4xl text-accent animate-pulse-glow"
        >
          <HiOutlineLockClosed />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Access <span className="text-gradient">Restricted</span>
        </h1>
        <p className="text-muted mb-10">
          You don't have permission to view this page. Please login with an authorized
          account or return to the homepage.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button as={Link} to="/login">
            <HiOutlineLogin /> Login
          </Button>
          <Button variant="outline" as={Link} to="/">
            <HiOutlineHome /> Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
