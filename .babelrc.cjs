module.exports = {
  plugins: [
    [
      'babel-plugin-root-import',
      {
        rootPathSuffix: 'develop/_js',
        rootPathPrefix: '~/'
      }
    ]
  ]
}
