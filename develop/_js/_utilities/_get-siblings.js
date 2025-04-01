/*
 * 兄弟要素を取得
 * @param  {Node} node 起点となる要素
 * @return {Array} 兄弟要素
 *
 * getSiblings(node)
 */

const getSiblings = (node) => {
  return Array.prototype.filter.call(node.parentNode.children, (sibling) => {
    return sibling !== node;
  });
};
export default getSiblings;
