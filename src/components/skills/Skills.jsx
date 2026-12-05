import "./skills.scss";
import { motion } from "framer-motion";
import { skills } from "./data";

const Skills = () => (
  <div className="skills">
    <motion.h1 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      My Skills &amp; Tools
    </motion.h1>
    <div className="groups">
      {Object.entries(skills).map(([group, list], i) => (
        <motion.div className="group" key={group}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15, duration: 0.6 }}>
          <h2>{group}</h2>
          <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
        </motion.div>
      ))}
    </div>
  </div>
);

export default Skills;
