import { motion } from "framer-motion";
import Image from "next/image";

const LeftAbout: React.FC = () => {
    return ( 
        <motion.div 
            initial={{ x: -150, opacity: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-5 lg:mb-auto mb-5">
            <Image 
                src="/images/ryan-photo.png"
                alt="Ryan Picture"
                height={300}
                width={300}
            />
            <div className="text-white text-center leading-loose space-y-4">
            <p>I&apos;m a Software Engineer passionate about building modern, scalable, and user-focused software. My experience spans full-stack development, cloud technologies, DevOps, automation, and CI/CD, with a strong focus on delivering reliable solutions that scale. Most recently, I served as a Lead Engineer, guiding technical decisions, mentoring developers, and contributing to the successful delivery of enterprise-grade applications.</p>
            <p>I embrace AI as a practical engineering tool to accelerate development, automate repetitive tasks, and explore better solutions to complex problems. To stay current in a fast-moving industry, I continuously invest time in learning emerging technologies, experimenting with new frameworks, and building personal projects that challenge my skills and expand my perspective.</p>
            <p>Outside of software engineering, I enjoy reading, playing video games, and transforming &quot;what if&quot; ideas into products that people can use and enjoy.</p>
            </div>
        </motion.div>
     );
}
 
export default LeftAbout;
