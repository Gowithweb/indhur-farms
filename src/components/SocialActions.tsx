import { MessageCircle, Instagram } from "lucide-react";
import { motion } from "framer-motion";

const SocialActions = () => {
    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
            {/* Instagram Button */}
            <motion.a
                href="https://www.instagram.com/indhur.farms/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.1, x: -5 }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-lg transition-all"
                aria-label="Follow us on Instagram"
            >
                <Instagram className="h-7 w-7" />
            </motion.a>

            {/* WhatsApp Button */}
            <motion.a
                href="https://wa.me/919030854213"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.1, x: -5 }}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all"
                aria-label="Order on WhatsApp"
            >
                <MessageCircle className="h-7 w-7" />
            </motion.a>
        </div>
    );
};

export default SocialActions;
