// module.exports = {
//   presets: [['@babel/preset-env', {targets: {node: 'current'}}]],
// };


// babel.config.js
module.exports = {
  presets: [
    "@babel/preset-env",    // modern JS
    "@babel/preset-react",  // React JSX
    "@babel/preset-typescript" // TypeScript (if you use .ts/.tsx)
  ],
};
