import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import './TreeHierarchy.css';

function TreeNode({ node, level = 0 }) {
  const [expanded, setExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <motion.div
      className="tree-node"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: level * 0.05 }}
    >
      <div
        className={`tree-node-content ${level === 0 ? 'root-node' : ''}`}
        style={{ borderLeftColor: node.color, borderLeftWidth: '3px' }}
        onClick={() => hasChildren && setExpanded(!expanded)}
      >
        <span className="tree-node-icon">{node.icon}</span>
        <div className="tree-node-info">
          <div className="tree-node-name">{node.name}</div>
          {node.description && (
            <div className="tree-node-desc">{node.description}</div>
          )}
        </div>
        {hasChildren && (
          <div
            className={`tree-expand-btn ${expanded ? 'expanded' : ''}`}
            style={{ background: node.color }}
          >
            <ChevronRight size={14} />
          </div>
        )}
      </div>

      {hasChildren && (
        <div
          className={`tree-children ${expanded ? 'expanded' : 'collapsed'}`}
          style={{ borderLeftColor: `${node.color}40` }}
        >
          {expanded && node.children.map((child, index) => (
            <TreeNode key={index} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function TreeHierarchy({ data }) {
  return (
    <div className="tree-container">
      <TreeNode node={data.root} />
    </div>
  );
}
