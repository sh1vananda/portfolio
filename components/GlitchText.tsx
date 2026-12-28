/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';

interface RevealTextProps {
  text: string;
  className?: string;
  reduceMotion: boolean;
}

const RevealText: React.FC<RevealTextProps> = ({ text, className = '', reduceMotion }) => {
  return (
    <h1 className={`overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      >
        {text}
      </motion.span>
    </h1>
  );
};

export default RevealText;
